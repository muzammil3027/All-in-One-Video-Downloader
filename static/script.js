/* script.js */
function toggleMenu() {
    const m = document.getElementById('mobileMenu');
    m.style.display = m.style.display === 'block' ? 'none' : 'block';
}

function toggleFaq(el) {
    const answer = el.nextElementSibling;
    const icon = el.querySelector('i');
    
    if (answer.style.display === 'block') {
        answer.style.display = 'none';
        icon.classList.remove('fa-minus');
        icon.classList.add('fa-plus');
    } else {
        answer.style.display = 'block';
        icon.classList.remove('fa-plus');
        icon.classList.add('fa-minus');
    }
}

async function pasteClipboard() {
    try {
        const text = await navigator.clipboard.readText();
        document.getElementById('urlInput').value = text;
    } catch (e) { alert("Permission denied. Please paste manually."); }
}

async function analyzeUrl() {
    const input = document.getElementById('urlInput');
    const url = input.value;
    const key = input.dataset.key;
    const btn = document.getElementById('analyzeBtn');
    const msg = document.getElementById('statusMsg');
    const resBox = document.getElementById('resultBox');

    if(!url) return;
    
    // Loading State
    btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Processing';
    btn.disabled = true;
    msg.innerText = "";
    resBox.style.display = 'none';

    try {
        const res = await fetch('/api/info', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({url: url, key: key})
        });
        const data = await res.json();
        
        if(res.ok) {
            document.getElementById('videoTitle').innerText = data.title;
            const list = document.getElementById('formatList');
            list.innerHTML = "";
            
            const safeTitle = data.title.replace(/'/g, "\\'"); 
            
            data.formats.forEach(f => {
                const isAudio = f.format_id === 'audio';
                const badgeClass = isAudio ? 'background:#FFF3E0; color:#F57C00' : '';
                const icon = isAudio ? 'fa-music' : 'fa-video';
                
                list.innerHTML += `
                <div class="format-item">
                    <div class="badge-quality">
                        <i class="fas ${icon}" style="color: #ccc; margin-right: 5px;"></i>
                        ${f.label} 
                        <span class="badge-type" style="${badgeClass}">${isAudio ? 'MP3' : 'MP4'}</span>
                    </div>
                    <button class="btn-download-sm" onclick="addTask('${url}', '${f.format_id}', '${safeTitle}')">
                        Download <i class="fas fa-arrow-down" style="font-size: 12px; margin-left: 5px;"></i>
                    </button>
                </div>`;
            });
            resBox.style.display = 'block';
            
            // Smooth scroll to results
            resBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
        } else {
            msg.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${data.error}`;
        }
    } catch(e) { 
        msg.innerHTML = `<i class="fas fa-wifi"></i> Connection Error. Please try again.`; 
    }
    
    btn.innerHTML = "Download";
    btn.disabled = false;
}

async function addTask(url, fid, title) {
    document.getElementById('resultBox').style.display = 'none';
    document.getElementById('urlInput').value = "";
    
    await fetch('/api/add', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            url: url, 
            format_id: fid,
            title: title
        })
    });
    pollStatus();
}

let pollingInterval = null;

function pollStatus() {
    if (pollingInterval) return; // Prevent multiple intervals

    pollingInterval = setInterval(async () => {
        const res = await fetch('/api/status');
        const data = await res.json();
        const box = document.getElementById('queueList');
        
        if(Object.keys(data).length === 0) { 
            box.innerHTML = ""; 
            return; 
        }
        
        let html = "";
        const keys = Object.keys(data).reverse(); // Newest first
        
        keys.forEach(k => {
            const t = data[k];
            
            let statusBadge = "";
            let progressWidth = t.progress;
            let actionHtml = "";
            let statusColor = "var(--primary)";

            if(t.status === 'completed') {
                statusBadge = `<span style="color:var(--primary); font-weight:700; font-size:13px;"><i class="fas fa-check-circle"></i> Complete</span>`;
                actionHtml = `<a href="/download/${t.id}" class="btn-download-sm" style="background:var(--primary);">Save File</a>`;
                progressWidth = 100;
            } else if (t.status === 'failed') {
                statusBadge = `<span style="color:#EF4444; font-weight:700; font-size:13px;"><i class="fas fa-times-circle"></i> Failed</span>`;
                actionHtml = `<span style="color:#EF4444; font-size:12px">${t.error}</span>`;
                statusColor = "#EF4444";
            } else {
                let label = t.status === 'downloading' ? `Downloading ${Math.round(t.progress)}%` : 'Processing...';
                statusBadge = `<span style="color:var(--accent); font-weight:600; font-size:13px;"><i class="fas fa-spinner fa-spin"></i> ${label}</span>`;
                statusColor = "var(--accent)";
            }
            
            html += `
            <div class="queue-card">
                <div class="progress-area">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                        <div style="font-weight:700; font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:200px;">${t.title}</div>
                        ${statusBadge}
                    </div>
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill" style="width:${progressWidth}%; background: ${statusColor}"></div>
                    </div>
                </div>
                <div style="margin-left: 10px;">${actionHtml}</div>
            </div>`;
        });
        box.innerHTML = html;
        
        // Stop polling if all completed/failed (optional optimization)
        // For now, we keep polling to catch new tasks
    }, 1000);
}

// Start polling on load in case of refresh
pollStatus();