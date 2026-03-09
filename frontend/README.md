# SaveSnap Frontend

A modern, responsive video downloader web app frontend built with **React** and **Tailwind CSS**.

## 🚀 Features

- **Modern UI** — Dark navy theme with indigo-to-purple gradients and glassmorphism effects
- **Responsive** — Mobile-first design with hamburger menu
- **Interactive** — URL input with simulated API call, FAQ accordion, download toast notifications
- **Platform tabs** — Switching hero subtitle per platform (Facebook, Instagram, TikTok, Twitter)
- **Results section** — Video preview, multiple quality download options (4K, 1080p, 720p, 360p, Audio)

## 📁 Project Structure

```
frontend/
├── package.json           # React + Tailwind dependencies
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
├── README.md              # This file
├── public/
│   └── index.html         # HTML template
└── src/
    ├── index.js           # React entry point
    ├── index.css          # Tailwind directives + custom styles
    └── App.jsx            # All components (Header, Hero, Results, Features, etc.)
```

## 🛠️ Setup & Development

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or later
- npm v7 or later

### Installation

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `frontend/build/` directory.

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#4F46E5` (indigo) | Buttons, accents |
| Secondary | `#7C3AED` (purple) | Gradient end |
| Accent | `#06B6D4` (cyan) | Highlights |
| Background | `#0F172A` (dark navy) | Page background |
| Surface | `#1E293B` | Card backgrounds |

## ⚙️ How It Works (Frontend Demo)

1. **Paste a URL** into the input bar
2. **Click Download** — a 2-second simulated API call runs
3. **View results** — mock download options appear (360p to 4K)
4. **Click a quality row** — toast notification confirms download start

> **Note:** This is a frontend demo with mock data. No real video downloading occurs. Connect the existing Python Flask backend (`/api/info` and `/api/add` endpoints) to add real download functionality.

## 🔗 Connecting to the Backend

The Flask backend (in the repo root) exposes:
- `POST /api/info` — fetch video metadata and available formats
- `POST /api/add` — queue a download task
- `GET /api/status` — poll download progress
- `GET /download/<task_id>` — retrieve completed file

To connect, replace the mock `setTimeout` in `HeroSection` with a `fetch('/api/info', { method: 'POST', body: JSON.stringify({ url }) })` call.
