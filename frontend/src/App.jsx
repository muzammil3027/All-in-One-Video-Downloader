import React, { useState, useEffect, useRef } from 'react';

// ─────────────────────────────────────────────
// CONSTANTS & MOCK DATA
// ─────────────────────────────────────────────

const PLATFORM_TABS = [
  { id: 'facebook', label: 'Facebook', color: '#1877F2', emoji: '📘' },
  { id: 'instagram', label: 'Instagram', color: '#E1306C', emoji: '📸' },
  { id: 'tiktok', label: 'TikTok', color: '#010101', emoji: '🎵' },
  { id: 'twitter', label: 'Twitter / X', color: '#1DA1F2', emoji: '🐦' },
];

const PLATFORM_SUBTITLES = {
  facebook: 'Download Facebook videos, Reels and Stories in HD quality — fast and free.',
  instagram: 'Save Instagram Reels, Stories, and posts in the best quality.',
  tiktok: 'Download TikTok videos without watermark in HD quality.',
  twitter: 'Download Twitter / X videos and GIFs in multiple qualities.',
  default: 'Free HD, 2K & 4K downloads. No registration. No software.',
};

const MOCK_RESULTS = {
  thumbnail: 'https://via.placeholder.com/480x270/1E293B/4F46E5?text=Video+Preview',
  title: 'Amazing Travel Vlog – Exploring Hidden Gems of Southeast Asia 🌏',
  duration: '12:34',
  formats: [
    { quality: '4K', format: 'MP4', size: '~450 MB', id: '4k' },
    { quality: '1080p', format: 'MP4', size: '~180 MB', id: '1080p' },
    { quality: '720p', format: 'MP4', size: '~95 MB', id: '720p' },
    { quality: '360p', format: 'MP4', size: '~40 MB', id: '360p' },
    { quality: 'Audio', format: 'MP3', size: '~8 MB', id: 'audio' },
  ],
};

const SUPPORTED_PLATFORMS = [
  { name: 'Facebook', emoji: '📘', color: 'from-blue-600 to-blue-700', bg: 'bg-blue-500/10' },
  { name: 'Instagram', emoji: '📸', color: 'from-pink-500 to-purple-600', bg: 'bg-pink-500/10' },
  { name: 'TikTok', emoji: '🎵', color: 'from-gray-800 to-gray-900', bg: 'bg-gray-700/30' },
  { name: 'Twitter / X', emoji: '🐦', color: 'from-sky-400 to-sky-500', bg: 'bg-sky-500/10' },
  { name: 'YouTube', emoji: '▶️', color: 'from-red-500 to-red-600', bg: 'bg-red-500/10' },
  { name: 'Threads', emoji: '🧵', color: 'from-gray-600 to-gray-700', bg: 'bg-gray-600/10' },
];

const FAQ_ITEMS = [
  {
    q: 'Is it free to use?',
    a: 'Yes! SaveSnap is completely free to use. There are no hidden fees, subscriptions, or premium tiers. Simply paste your video URL and download.',
  },
  {
    q: 'Do you store downloaded videos?',
    a: 'No. SaveSnap does not store any videos or personal data. All processing happens in real time and no files are saved on our servers after your download completes.',
  },
  {
    q: 'Can I download private videos?',
    a: 'SaveSnap can only download publicly accessible videos. Private videos, stories visible only to friends, or password-protected content cannot be downloaded.',
  },
  {
    q: 'How do I download on iPhone?',
    a: 'On iPhone, after clicking Download, tap and hold the Download button, then select "Download Linked File". The video will save to your Files app. You can then save it to your Camera Roll.',
  },
  {
    q: 'What formats are supported?',
    a: 'SaveSnap supports MP4 video downloads in 360p, 720p, 1080p, 2K, and 4K resolutions (when available from the source), as well as MP3 audio extraction.',
  },
];

// ─────────────────────────────────────────────
// SPINNER COMPONENT
// ─────────────────────────────────────────────
const Spinner = ({ size = 'sm' }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' };
  return (
    <svg
      className={`animate-spin ${sizes[size]} text-white`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
};

// ─────────────────────────────────────────────
// TOAST COMPONENT
// ─────────────────────────────────────────────
const Toast = ({ message, visible }) => {
  if (!visible) return null;
  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl text-white font-medium shadow-2xl toast"
      style={{ background: 'linear-gradient(135deg, #4F46E5, #7C3AED)' }}
    >
      <span className="text-xl">✅</span>
      <span>{message}</span>
    </div>
  );
};

// ─────────────────────────────────────────────
// HEADER / NAVBAR COMPONENT
// ─────────────────────────────────────────────
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('English');

  const languages = ['English', 'Spanish', 'French', 'German', 'Portuguese', 'Japanese'];
  const navLinks = ['Home', 'Instagram', 'TikTok', 'Twitter', 'How to Use'];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (!e.target.closest('[data-lang-dropdown]')) setLangOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-[#0F172A]/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group" aria-label="SaveSnap Home">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center btn-primary shadow-lg shadow-indigo-500/30">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <span className="text-xl font-bold">
              <span className="gradient-text">Save</span>
              <span className="text-white">Snap</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s/g, '-')}`}
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Language dropdown + Mobile toggle */}
          <div className="flex items-center gap-3">
            {/* Language Dropdown */}
            <div className="relative" data-lang-dropdown="true">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-all"
                aria-expanded={langOpen}
                aria-haspopup="listbox"
              >
                🌐 <span>{selectedLang}</span>
                <svg className={`w-4 h-4 transition-transform ${langOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {langOpen && (
                <div
                  className="absolute right-0 mt-2 w-40 rounded-xl overflow-hidden shadow-xl border border-white/10 animate-slide-down"
                  style={{ background: '#1E293B' }}
                  role="listbox"
                  aria-label="Select language"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      role="option"
                      aria-selected={selectedLang === lang}
                      onClick={() => { setSelectedLang(lang); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        selectedLang === lang
                          ? 'text-white bg-indigo-600/40'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-white/10 mt-1 animate-slide-down">
            <div className="pt-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s/g, '-')}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                >
                  {link}
                </a>
              ))}
              {/* Mobile language selector */}
              <div className="px-4 pt-2 border-t border-white/10 mt-2">
                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Language</p>
                <div className="grid grid-cols-3 gap-1">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => { setSelectedLang(lang); setMobileOpen(false); }}
                      className={`py-1.5 text-xs rounded-lg text-center transition-colors ${
                        selectedLang === lang
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

// ─────────────────────────────────────────────
// SKELETON LOADER (Results placeholder)
// ─────────────────────────────────────────────
const SkeletonLoader = () => (
  <div className="mt-10 glass-card rounded-2xl p-6 animate-pulse" aria-label="Loading results" role="status">
    <div className="flex flex-col md:flex-row gap-6">
      <div className="skeleton w-full md:w-64 h-40 rounded-xl flex-shrink-0" />
      <div className="flex-1 space-y-3">
        <div className="skeleton h-5 rounded-lg w-3/4" />
        <div className="skeleton h-4 rounded-lg w-1/4" />
        <div className="space-y-2 mt-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-12 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
    <span className="sr-only">Processing your video, please wait…</span>
  </div>
);

// ─────────────────────────────────────────────
// RESULTS SECTION COMPONENT
// ─────────────────────────────────────────────
const ResultsSection = ({ results, onDownload, downloadingId }) => (
  <section
    id="results"
    className="mt-10 glass-card rounded-2xl overflow-hidden animate-fade-in"
    aria-label="Download options"
  >
    {/* Video info */}
    <div className="flex flex-col md:flex-row gap-6 p-6 border-b border-white/10">
      <div className="w-full md:w-64 flex-shrink-0">
        <div className="relative rounded-xl overflow-hidden bg-[#0F172A] aspect-video">
          <img
            src={results.thumbnail}
            alt="Video thumbnail preview"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270"><rect fill="%231E293B" width="480" height="270"/><text x="50%25" y="50%25" fill="%234F46E5" text-anchor="middle" dy=".3em" font-size="18" font-family="sans-serif">Video Preview</text></svg>';
            }}
          />
          {/* Duration badge */}
          <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-0.5 rounded-md font-mono">
            {results.duration}
          </span>
          {/* Play icon overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-black/40 flex items-center justify-center backdrop-blur-sm">
              <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-white leading-snug line-clamp-2">{results.title}</h3>
        <p className="text-sm text-gray-400 mt-1 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Duration: {results.duration}
        </p>
        <p className="text-sm text-emerald-400 mt-2 font-medium">✅ Ready to download</p>
      </div>
    </div>

    {/* Download table */}
    <div className="p-6">
      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Choose Quality</h4>
      <div className="space-y-3">
        {results.formats.map((fmt) => (
          <div
            key={fmt.id}
            className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-indigo-500/30 transition-all duration-200 group"
          >
            <div className="flex items-center gap-4">
              {/* Quality badge */}
              <span
                className={`inline-flex items-center justify-center w-16 h-8 rounded-lg text-xs font-bold ${
                  fmt.quality === '4K'
                    ? 'bg-purple-600/30 text-purple-300 border border-purple-500/40'
                    : fmt.quality === '1080p'
                    ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40'
                    : fmt.quality === '720p'
                    ? 'bg-cyan-600/30 text-cyan-300 border border-cyan-500/40'
                    : fmt.quality === 'Audio'
                    ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                    : 'bg-gray-600/30 text-gray-300 border border-gray-500/40'
                }`}
              >
                {fmt.quality}
              </span>
              <div>
                <p className="text-sm font-medium text-white">{fmt.format}</p>
                <p className="text-xs text-gray-400">{fmt.size}</p>
              </div>
            </div>

            {/* Download button */}
            <button
              onClick={() => onDownload(fmt.id)}
              disabled={downloadingId === fmt.id}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold text-white btn-primary disabled:opacity-70 disabled:cursor-wait min-w-[130px] justify-center"
              aria-label={`Download ${fmt.quality} ${fmt.format}`}
            >
              {downloadingId === fmt.id ? (
                <>
                  <Spinner size="sm" />
                  <span>Preparing...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  <span>Download</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// HERO SECTION COMPONENT
// ─────────────────────────────────────────────
const HeroSection = ({ onShowToast }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const inputRef = useRef(null);

  const subtitle =
    activeTab ? PLATFORM_SUBTITLES[activeTab] : PLATFORM_SUBTITLES.default;

  const handleDownload = () => {
    if (!url.trim()) return;
    setLoading(true);
    setResults(null);
    // Simulate a 2-second API call
    setTimeout(() => {
      setLoading(false);
      setResults(MOCK_RESULTS);
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }, 2000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleDownload();
  };

  const handleQualityDownload = (fmtId) => {
    setDownloadingId(fmtId);
    setTimeout(() => {
      setDownloadingId(null);
      onShowToast('Your download is starting!');
    }, 1500);
  };

  const handlePaste = (e) => {
    // Automatically trigger download after paste
    const pasted = e.clipboardData.getData('text');
    if (pasted) {
      setUrl(pasted);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1a1f3a 50%, #0F172A 100%)' }}
    >
      {/* Background glow blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium text-indigo-300 border border-indigo-500/30 bg-indigo-500/10 mb-6">
          <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" aria-hidden="true" />
          Free · No Registration · No Software
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
          Download Videos from{' '}
          <span className="gradient-text">Any Platform</span>
        </h1>

        {/* Platform tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {PLATFORM_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(activeTab === tab.id ? null : tab.id)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeTab === tab.id
                  ? 'border-indigo-400 bg-indigo-500/20 text-white'
                  : 'border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/10'
              }`}
              aria-pressed={activeTab === tab.id}
            >
              <span aria-hidden="true">{tab.emoji}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Subtitle */}
        <p className="text-lg text-gray-300 mb-8 transition-all duration-300 min-h-[2rem]">
          {subtitle}
        </p>

        {/* URL Input */}
        <div className="input-glow rounded-2xl transition-all duration-300">
          <div className="flex flex-col sm:flex-row gap-3 p-2 glass-card rounded-2xl">
            <input
              ref={inputRef}
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              onPaste={handlePaste}
              placeholder="Paste your video link here (Facebook, Instagram, TikTok...)"
              className="flex-1 bg-transparent px-4 py-3 text-white placeholder-gray-500 outline-none text-sm min-w-0"
              aria-label="Video URL input"
              autoComplete="off"
              spellCheck={false}
            />
            <button
              onClick={handleDownload}
              disabled={!url.trim() || loading}
              className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl text-white font-semibold text-sm btn-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none whitespace-nowrap flex-shrink-0"
              aria-label="Start download"
            >
              {loading ? (
                <>
                  <Spinner size="sm" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  <span>Download</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Supported platform badges */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {SUPPORTED_PLATFORMS.map((p) => (
            <span
              key={p.name}
              className={`platform-badge flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-gray-300 bg-white/5 border border-white/10`}
            >
              <span aria-hidden="true">{p.emoji}</span>
              {p.name}
            </span>
          ))}
        </div>

        {/* Loading skeleton or results */}
        {loading && <SkeletonLoader />}
        {!loading && results && (
          <ResultsSection
            results={results}
            onDownload={handleQualityDownload}
            downloadingId={downloadingId}
          />
        )}
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────
// FEATURES SECTION COMPONENT
// ─────────────────────────────────────────────
const FeaturesSection = () => {
  const features = [
    {
      icon: '🏆',
      title: 'Highest Quality',
      desc: 'Download up to 4K Ultra HD resolution with crystal-clear audio. Never compromise on quality.',
      color: 'from-yellow-500/20 to-orange-500/10',
      border: 'border-yellow-500/20',
    },
    {
      icon: '⚡',
      title: 'Fast & Free',
      desc: 'No login, no payment, no software installation — just paste your link and download in seconds.',
      color: 'from-blue-500/20 to-cyan-500/10',
      border: 'border-blue-500/20',
    },
    {
      icon: '📱',
      title: 'All Devices',
      desc: 'Works perfectly on Android, iOS, Windows, Mac, and Linux. Download anywhere, anytime.',
      color: 'from-purple-500/20 to-pink-500/10',
      border: 'border-purple-500/20',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 bg-[#0F172A]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Why Choose <span className="gradient-text">SaveSnap?</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            The fastest, most reliable video downloader — completely free with no strings attached.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className={`glass-card rounded-2xl p-7 border ${f.border} hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 group`}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 text-2xl group-hover:scale-110 transition-transform`} aria-hidden="true">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────
// HOW IT WORKS SECTION COMPONENT
// ─────────────────────────────────────────────
const HowItWorksSection = () => {
  const steps = [
    {
      num: '01',
      icon: '📋',
      title: 'Copy the Link',
      desc: 'Open Facebook, Instagram, TikTok, or Twitter. Find the video and copy its URL.',
    },
    {
      num: '02',
      icon: '📥',
      title: 'Paste & Process',
      desc: 'Paste the link into the input box at the top and click the Download button.',
    },
    {
      num: '03',
      icon: '⬇️',
      title: 'Download & Enjoy',
      desc: 'Choose your preferred quality (360p to 4K) and download instantly.',
    },
  ];

  return (
    <section id="how-to-use" className="py-20 px-4" style={{ background: '#1E293B' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Download any video in 3 simple steps — no technical knowledge required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={step.num} className="relative text-center group">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[calc(50%+3rem)] right-[calc(-50%+3rem)] h-0.5 bg-gradient-to-r from-indigo-500/50 to-purple-500/50" aria-hidden="true" />
              )}

              {/* Number badge */}
              <div className="relative inline-flex mb-5">
                <div className="w-20 h-20 rounded-2xl glass-card border border-indigo-500/30 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full text-xs font-bold text-white flex items-center justify-center btn-primary shadow-lg">
                  {step.num}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────
// SUPPORTED PLATFORMS SECTION COMPONENT
// ─────────────────────────────────────────────
const PlatformsSection = () => (
  <section className="py-20 px-4 bg-[#0F172A]">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Supported <span className="gradient-text">Platforms</span>
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          One tool to download from all major social media platforms.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {SUPPORTED_PLATFORMS.map((p) => (
          <div
            key={p.name}
            className={`glass-card ${p.bg} rounded-2xl p-5 flex flex-col items-center gap-3 hover:scale-105 hover:border-indigo-500/40 transition-all duration-300 cursor-pointer group border border-white/5`}
          >
            <span className="text-4xl group-hover:scale-110 transition-transform" aria-hidden="true">{p.emoji}</span>
            <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors text-center leading-tight">
              {p.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// FAQ ACCORDION ITEM
// ─────────────────────────────────────────────
const FAQItem = ({ item, isOpen, onToggle }) => (
  <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-5 text-left group hover:bg-white/5 transition-colors"
      aria-expanded={isOpen}
    >
      <span className="font-semibold text-white text-sm sm:text-base pr-4">{item.q}</span>
      <span
        className={`flex-shrink-0 w-8 h-8 rounded-full border border-indigo-500/40 flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'bg-indigo-600 border-indigo-500 rotate-180' : 'bg-transparent group-hover:bg-indigo-500/20'
        }`}
        aria-hidden="true"
      >
        <svg className="w-4 h-4 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </button>
    {isOpen && (
      <div className="px-5 pb-5 animate-fade-in">
        <p className="text-gray-400 text-sm leading-relaxed">{item.a}</p>
      </div>
    )}
  </div>
);

// ─────────────────────────────────────────────
// FAQ SECTION COMPONENT
// ─────────────────────────────────────────────
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-20 px-4" style={{ background: '#1E293B' }}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-400">Everything you need to know about SaveSnap.</p>
        </div>

        <div className="space-y-3" role="list" aria-label="FAQ accordion">
          {FAQ_ITEMS.map((item, i) => (
            <div key={i} role="listitem">
              <FAQItem
                item={item}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────
// FOOTER COMPONENT
// ─────────────────────────────────────────────
const Footer = () => (
  <footer className="bg-[#0F172A] border-t border-white/5">
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo + tagline */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center btn-primary shadow-lg">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-lg font-bold">
              <span className="gradient-text">Save</span>
              <span className="text-white">Snap</span>
            </span>
          </div>
          <p className="text-gray-500 text-sm">Download any video. Free, fast, no registration.</p>
        </div>

        {/* Links */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {['Contact', 'Blog', 'Terms of Service', 'Privacy Policy'].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(/\s/g, '-')}`}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 text-center">
        <p className="text-gray-600 text-sm">
          © 2026 SaveSnap. All rights reserved.{' '}
          <span className="text-gray-700">
            · For personal use only. Respect copyright laws.
          </span>
        </p>
      </div>
    </div>
  </footer>
);

// ─────────────────────────────────────────────
// MAIN APP COMPONENT
// ─────────────────────────────────────────────
const App = () => {
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    // Clear any existing timer
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(msg);
    setToastVisible(true);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 3000);
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main>
        <HeroSection onShowToast={showToast} />
        <FeaturesSection />
        <HowItWorksSection />
        <PlatformsSection />
        <FAQSection />
      </main>
      <Footer />
      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
};

export default App;
