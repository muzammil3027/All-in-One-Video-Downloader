import os
import threading
import uuid
import re
import time
from datetime import datetime, timedelta
from flask import Flask, render_template, request, jsonify, send_file, session, redirect, url_for
import yt_dlp
from content_data import PLATFORM_DATA

app = Flask(__name__)
app.secret_key = 'snapsave_ultimate_secret'

# --- Config ---
DOWNLOAD_FOLDER = 'downloads'
MAX_FILE_AGE_MINUTES = 10 
PROJECT_DIR = os.path.dirname(os.path.abspath(__file__))
FFMPEG_PATH = os.path.join(PROJECT_DIR, 'ffmpeg.exe')
COOKIES_PATH = os.path.join(PROJECT_DIR, 'cookies.txt')

if not os.path.exists(DOWNLOAD_FOLDER):
    os.makedirs(DOWNLOAD_FOLDER)

download_queue = {}

# --- Cleanup Monitor ---
def cleanup_monitor():
    while True:
        try:
            expiration_time = datetime.now() - timedelta(minutes=MAX_FILE_AGE_MINUTES)
            for task_id, task in list(download_queue.items()):
                if task['created_at'] < expiration_time:
                    t = download_queue.pop(task_id, None)
                    if t and os.path.exists(t.get('filepath', '')):
                        try: os.remove(t['filepath'])
                        except: pass
        except: pass
        time.sleep(60)

threading.Thread(target=cleanup_monitor, daemon=True).start()

# --- Helpers ---
@app.context_processor
def inject_vars():
    return dict(platforms=PLATFORM_DATA)

# --- Routes ---
@app.route('/')
def home():
    return render_template('home.html')

@app.route('/<platform_key>')
def platform_page(platform_key):
    if platform_key in PLATFORM_DATA:
        data = PLATFORM_DATA[platform_key]
        return render_template('downloader.html', page=data, key=platform_key)
    if platform_key in ['about', 'contact', 'privacy', 'disclaimer', 'terms']:
        return render_template(f'pages/{platform_key}.html', title=platform_key.replace('_', ' ').title())
    return redirect(url_for('home'))

@app.route('/api/info', methods=['POST'])
def get_info():
    data = request.json
    url = data.get('url')
    key = data.get('key')
    
    # Validate
    if key and key in PLATFORM_DATA:
        if key not in ['ok_ru', 'twitter']:
            pat = PLATFORM_DATA[key]['pattern']
            if not re.search(pat, url, re.IGNORECASE):
                return jsonify({'error': f'Invalid URL. Please paste a valid {PLATFORM_DATA[key]["name"]} link.'}), 400

    ydl_opts = {
        'quiet': True, 'no_warnings': True,
        'http_headers': {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
    }
    if os.path.exists(COOKIES_PATH): ydl_opts['cookiefile'] = COOKIES_PATH

    # Add timeout for OK.ru to prevent hanging
    if 'ok.ru' in url:
        ydl_opts['socket_timeout'] = 30  # 30 second timeout
        ydl_opts['extractor_args'] = {'generic': ['--socket-timeout', '30']}

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=False)
            formats = []
            seen = set()
            for f in info.get('formats', []):
                if f.get('height'):
                    h = f['height']
                    label = f"{h}p HD" if h >= 720 else f"{h}p"
                    if h not in seen:
                        formats.append({'format_id': f['format_id'], 'label': label, 'height': h})
                        seen.add(h)
            formats.sort(key=lambda x: x['height'], reverse=True)
            formats.append({'format_id': 'audio', 'label': 'Audio MP3', 'height': 0})
            if not formats: formats.append({'format_id': 'best', 'label': 'Best Quality', 'height': 9999})
            return jsonify({'title': info.get('title', 'Video'), 'formats': formats})
    except Exception as e:
        error_msg = str(e)
        return jsonify({'error': 'Video not found or private. ' + error_msg}), 400

@app.route('/api/add', methods=['POST'])
def add_task():
    data = request.json
    task_id = str(uuid.uuid4())
    url = data.get('url')

    title = data.get('title', 'Video Download')
    if len(title) > 50: title = title[:47] + "..."

    download_queue[task_id] = {
        'id': task_id, 
        'url': url,
        'title': title,
        'status': 'pending', 
        'progress': 0, 
        'created_at': datetime.now()
    }
    threading.Thread(target=run_download, args=(task_id, url, data.get('format_id')), daemon=True).start()
    return jsonify({'task_id': task_id})

@app.route('/api/status', methods=['GET'])
def get_status():
    safe = {}
    for tid, task in download_queue.items():
        t = task.copy()
        del t['created_at']
        safe[tid] = t
    return jsonify(safe)

@app.route('/download/<task_id>')
def download_file(task_id):
    task = download_queue.get(task_id)
    if not task or not os.path.exists(task.get('filepath', '')): return "Expired", 404
    return send_file(task['filepath'], as_attachment=True, download_name=task.get('filename'))

def progress_hook(d, task_id):
    if d['status'] == 'downloading':
        try: download_queue[task_id]['progress'] = float(d.get('_percent_str', '0%').replace('%',''))
        except: pass
        download_queue[task_id]['status'] = 'downloading'
    elif d['status'] == 'finished':
        download_queue[task_id]['progress'] = 99
        download_queue[task_id]['status'] = 'processing'

def run_download(task_id, url, format_id):
    path = os.path.join(DOWNLOAD_FOLDER, f"{task_id}.%(ext)s")
    ffmpeg = FFMPEG_PATH if os.path.exists(FFMPEG_PATH) else None
    
    opts = {
        'outtmpl': path, 
        'noplaylist': True, 
        'quiet': True, 
        'ffmpeg_location': ffmpeg,
        'progress_hooks': [lambda d: progress_hook(d, task_id)],
        'http_headers': {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
    }
    if os.path.exists(COOKIES_PATH): opts['cookiefile'] = COOKIES_PATH

    if format_id == 'audio':
        # AUDIO MODE
        opts['format'] = 'bestaudio/best'
        opts['postprocessors'] = [{'key': 'FFmpegExtractAudio','preferredcodec': 'mp3'}]
    else:
        # VIDEO MODE
        # --- SMART LOGIC ---
        # If it's TikTok or Instagram, we MUST re-encode (Slow but safe)
        if 'tiktok.com' in url or 'instagram.com' in url:
            opts['format'] = 'bestvideo+bestaudio/best'
            opts['postprocessors'] = [{'key': 'FFmpegVideoConvertor', 'preferedformat': 'mp4'}]
            opts['postprocessor_args'] = {'videoconvertor': ['-vcodec', 'libx264', '-acodec', 'aac']}
        elif 'ok.ru' in url:
            # OK.ru OPTIMIZATION: Fastest possible download
            # Priority: 1) Best single-file MP4, 2) Best single file, 3) Best merged
            # This minimizes processing time
            opts['format'] = 'best[ext=mp4]/best'
            # Minimal post-processing with copy codecs (remux only, no encoding)
            opts['postprocessors'] = [
                {
                    'key': 'FFmpegVideoConvertor',
                    'preferedformat': 'mp4'
                }
            ]
            # Copy codecs for fastest processing (no CPU-intensive encoding)
            opts['postprocessor_args'] = {
                'videoconvertor': ['-c', 'copy']
            }
            # Optimize for speed
            opts['merge_output_format'] = 'mp4'
            opts['concurrent_fragments'] = 4  # Parallel fragment downloads
        else:
            # For Facebook, LinkedIn, etc., use fast remux with copy codecs
            opts['format'] = 'bestvideo+bestaudio/best'
            opts['postprocessors'] = [
                {
                    'key': 'FFmpegVideoConvertor',
                    'preferedformat': 'mp4'
                }
            ]
            # Use copy codecs for fast remuxing (no re-encoding)
            opts['postprocessor_args'] = {
                'videoconvertor': ['-c:v', 'copy', '-c:a', 'copy']
            }

    try:
        download_queue[task_id]['status'] = 'starting'
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(url, download=True)
            fn = ydl.prepare_filename(info)
            base = os.path.splitext(fn)[0]
            
            final = base + ('.mp3' if format_id == 'audio' else '.mp4')
            
            # Robust Finder
            if not os.path.exists(final):
                 if os.path.exists(fn): final = fn
                 elif os.path.exists(base + '.mkv'): final = base + '.mkv'
                 elif os.path.exists(base + '.webm'): final = base + '.webm'
                 
            download_queue[task_id]['filepath'] = final
            download_queue[task_id]['filename'] = os.path.basename(final)
        
        download_queue[task_id]['progress'] = 100
        download_queue[task_id]['status'] = 'completed'
    except Exception as e:
        download_queue[task_id]['status'] = 'failed'
        download_queue[task_id]['error'] = str(e)

if __name__ == '__main__':
    app.run(debug=True, port=5000)