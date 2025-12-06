# This file contains the unique text for every page to ensure High SEO ranking.

PLATFORM_DATA = {
    'facebook': {
        'name': 'Facebook',
        'title': 'Facebook Video Downloader - 4K & 1080p Support',
        'desc': 'Download Facebook videos in 4K, 2K, and 1080p Full HD. Save FB videos to MP4 fast and free.',
        'h1': 'Facebook Video Downloader',
        'icon': 'fa-facebook',
        'color': '#1877F2',
        'pattern': r'(facebook\.com|fb\.watch)/',
        'steps': [
            'Copy the link of the Facebook video you want to save.',
            'Paste the link into the input box above.',
            'Select your preferred quality (SD, HD, 4K) and click Download.'
        ],
        'faq': [
            ('Can I download private Facebook videos?', 'Currently, we support public videos. Private video support is coming soon.'),
            ('Where are videos saved?', 'Videos are saved in the "Downloads" folder on your PC or Mobile gallery.'),
            ('Is it free?', 'Yes, this tool is 100% free and unlimited.')
        ]
    },
    'instagram': {
        'name': 'Instagram',
        'title': 'Instagram Downloader - Reels, Stories, Photos',
        'desc': 'Download Instagram Reels, IGTV, Photos, and Stories. High quality MP4 downloader for Instagram.',
        'h1': 'Instagram Reels & Video Downloader',
        'icon': 'fa-instagram',
        'color': '#E1306C',
        'pattern': r'instagram\.com/',
        'steps': [
            'Open Instagram and find the Reel or Video.',
            'Click the three dots (...) and select "Copy Link".',
            'Paste the URL here and tap Download.'
        ],
        'faq': [
            ('Can I download Stories?', 'Yes, simply paste the story link to download it.'),
            ('Does the user know I downloaded it?', 'No, our tool is completely anonymous.'),
            ('Do you support Carousel posts?', 'Yes, we can extract multiple photos/videos from a single post.')
        ]
    },
    'tiktok': {
        'name': 'TikTok',
        'title': 'TikTok Downloader Without Watermark',
        'desc': 'Save TikTok videos without the watermark in HD. Fast TikTok MP4 and MP3 downloader.',
        'h1': 'TikTok Video Downloader (No Watermark)',
        'icon': 'fa-tiktok',
        'color': '#000000',
        'pattern': r'tiktok\.com/',
        'steps': [
            'Open the TikTok app and find the video.',
            'Tap "Share" and click "Copy Link".',
            'Paste the link above to remove the watermark.'
        ],
        'faq': [
            ('Is the watermark really removed?', 'Yes, we use advanced processing to give you the clean video.'),
            ('Can I download just the sound?', 'Yes, select the "Audio (MP3)" option after analyzing.'),
            ('Does it work on iPhone?', 'Yes, it works perfectly on iOS via Safari or Chrome.')
        ]
    },
    'twitter': {
        'name': 'Twitter',
        'title': 'Twitter Video Downloader - Save X Videos',
        'desc': 'Download videos and GIFs from Twitter (X). Save Twitter videos to MP4 in HD quality.',
        'h1': 'Twitter / X Video Downloader',
        'icon': 'fa-twitter',
        'color': '#1DA1F2',
        'pattern': r'(twitter\.com|x\.com)/',
        'steps': [
            'Click the Share icon on the Tweet.',
            'Select "Copy Link to Tweet".',
            'Paste it here to extract the video.'
        ],
        'faq': [
            ('Can I download GIFs?', 'Yes, Twitter GIFs are converted to MP4 video files.'),
            ('What is the max quality?', 'We support up to the original quality uploaded (usually 1080p).')
        ]
    },
    'pinterest': {
        'name': 'Pinterest',
        'title': 'Pinterest Video Downloader - Save Pins',
        'desc': 'Download Pinterest videos, GIFs, and images. Save Pins to your device easily.',
        'h1': 'Pinterest Video Downloader',
        'icon': 'fa-pinterest',
        'color': '#E60023',
        'pattern': r'pinterest\.',
        'steps': ['Open the Pin.', 'Copy the URL from the address bar or share menu.', 'Paste and download.'],
        'faq': [('Can I download images?', 'Yes, this tool works for both video pins and image pins.')]
    },
    'dailymotion': {
        'name': 'Dailymotion',
        'title': 'Dailymotion Video Downloader',
        'desc': 'Download Dailymotion videos online in Full HD. Fast server speed.',
        'h1': 'Dailymotion Downloader',
        'icon': 'fa-dailymotion',
        'color': '#0066DC',
        'pattern': r'dailymotion\.com/',
        'steps': ['Copy the video URL.', 'Paste it above.', 'Choose your quality.'],
        'faq': [('Is 4K supported?', 'If the original video is 4K, we can likely download it.')]
    },
    'linkedin': {
        'name': 'LinkedIn',
        'title': 'LinkedIn Video Downloader',
        'desc': 'Download videos from LinkedIn posts and learning courses.',
        'h1': 'LinkedIn Video Saver',
        'icon': 'fa-linkedin',
        'color': '#0A66C2',
        'pattern': r'linkedin\.com/',
        'steps': ['Find the post with the video.', 'Click the three dots -> Copy Link to Post.', 'Download here.'],
        'faq': [('Can I download learning courses?', 'Only public videos from posts are supported.')]
    },
    'reddit': {
        'name': 'Reddit',
        'title': 'Reddit Video Downloader with Audio',
        'desc': 'Download Reddit videos with sound. Save videos from subreddits easily.',
        'h1': 'Reddit Video Downloader',
        'icon': 'fa-reddit',
        'color': '#FF4500',
        'pattern': r'reddit\.com/',
        'steps': ['Copy the link to the Reddit thread.', 'Paste it into the box.', 'Download MP4.'],
        'faq': [('Does it have sound?', 'Yes, we merge the video and audio tracks automatically.')]
    },
    'twitch': {
        'name': 'Twitch',
        'title': 'Twitch Clip Downloader',
        'desc': 'Download Twitch clips and VODs. Save gaming moments to your PC.',
        'h1': 'Twitch Clip Downloader',
        'icon': 'fa-twitch',
        'color': '#9146FF',
        'pattern': r'twitch\.tv/',
        'steps': ['Go to the Clip page.', 'Copy the URL.', 'Paste and Save.'],
        'faq': [('Can I download full streams?', 'Downloading very long streams (4h+) might timeout. Clips work best.')]
    },
    'vimeo': {
        'name': 'Vimeo',
        'title': 'Vimeo Downloader Online',
        'desc': 'Download Vimeo videos securely. Supports private videos if you have access.',
        'h1': 'Vimeo Video Downloader',
        'icon': 'fa-vimeo',
        'color': '#1AB7EA',
        'pattern': r'vimeo\.com/',
        'steps': ['Copy the Vimeo link.', 'Paste it above.', 'Save to MP4.'],
        'faq': [('Is it free?', 'Yes, completely free.')]
    },
    'soundcloud': {
        'name': 'SoundCloud',
        'title': 'SoundCloud MP3 Downloader',
        'desc': 'Convert and download SoundCloud tracks to MP3. Best music downloader.',
        'h1': 'SoundCloud to MP3',
        'icon': 'fa-soundcloud',
        'color': '#FF5500',
        'pattern': r'soundcloud\.com/',
        'steps': ['Copy the song URL.', 'Paste it here.', 'Download MP3.'],
        'faq': [('What is the bitrate?', 'We typically extract 128kbps or higher depending on the source.')]
    },
    'tumblr': {
        'name': 'Tumblr',
        'title': 'Tumblr Video Downloader',
        'desc': 'Save videos and GIFs from Tumblr blogs.',
        'h1': 'Tumblr Downloader',
        'icon': 'fa-tumblr',
        'color': '#36465D',
        'pattern': r'tumblr\.com/',
        'steps': ['Click share on the post.', 'Copy Link.', 'Paste and Download.'],
        'faq': []
    },
    'ok_ru': {
        'name': 'OK.ru',
        'title': 'OK.ru Video Downloader',
        'desc': 'Download videos from Odnoklassniki (OK.ru) in HD.',
        'h1': 'OK.ru Video Saver',
        'icon': 'fa-odnoklassniki',
        'color': '#EE8208',
        'pattern': r'ok\.ru/',  # Fixed: Broader regex
        'steps': ['Copy the video link.', 'Paste it above.', 'Download.'],
        'faq': []
    },
    'streamable': {
        'name': 'Streamable',
        'title': 'Streamable Video Downloader',
        'desc': 'Download videos hosted on Streamable.com.',
        'h1': 'Streamable Downloader',
        'icon': 'fa-play',
        'color': '#0f90fa',
        'pattern': r'streamable\.com/',
        'steps': ['Copy URL.', 'Paste.', 'Download.'],
        'faq': []
    }
}