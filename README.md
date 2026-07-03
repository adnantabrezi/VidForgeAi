# VidForge AI — Video Content Creator & Auto-Editor

AI-powered video content creation platform that generates scripts, assembles footage, adds voiceovers, auto-edits, and optimizes for all platforms.

## Features

- 🎬 **AI Script Generation** — Claude AI creates complete video scripts with scene breakdowns
- 🎥 **Video Creation Pipeline** — Auto-find stock footage, generate AI visuals, add TTS voiceovers
- ✂️ **Auto-Editing** — AI-driven pacing, color grading, subtitle generation, watermarks
- 🎨 **Customization** — Templates, brand colors/logos, style presets, duration control
- 📱 **Platform Optimization** — Auto-resize for YouTube, TikTok, Instagram, Twitter, LinkedIn
- 📊 **Analytics & Predictions** — View count predictions, engagement scoring, best posting times

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Vanilla CSS (Custom Design System) |
| Backend | Express.js (Node.js) |
| AI | Claude API (Anthropic) |
| Video | FFmpeg (fluent-ffmpeg) |
| Stock Media | Pexels API |
| Icons | Lucide React |
| Animations | Framer Motion |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+
- FFmpeg (optional, for video processing)

### Setup

```bash
# 1. Clone the repository
cd "Ai Video Content Creator & Auto-Editor"

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Edit .env with your API keys:
# - ANTHROPIC_API_KEY (Claude AI)
# - PEXELS_API_KEY (Stock footage)

# 4. Start development servers
npm run dev
```

This starts:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

### API Keys

| Service | Purpose | Get Key |
|---------|---------|---------|
| Anthropic Claude | Script generation | [console.anthropic.com](https://console.anthropic.com) |
| Pexels | Stock footage | [pexels.com/api](https://www.pexels.com/api/) |

> The app works in **demo mode** without API keys, using fallback data for scripts and stock media.

## Project Structure

```
├── client/               # React Frontend (Vite)
│   ├── src/
│   │   ├── components/   # Layout, common components
│   │   ├── pages/        # Dashboard, Script Gen, Editor, Analytics, Export, Settings
│   │   ├── services/     # API service layer
│   │   └── styles/       # Design system CSS
│   └── index.html
│
├── server/               # Node.js Backend (Express)
│   └── src/
│       ├── routes/       # API endpoints
│       └── services/     # Claude AI, FFmpeg, Stock Media, Analytics
│
├── .agents/AGENTS.md     # System definition & progress tracker
├── .env.example          # Environment template
└── package.json          # Monorepo root
```

## Pages

1. **Dashboard** — Project hub with stats, workflow pipeline, quick actions
2. **Script Generator** — AI script creation with content type, tone, duration options
3. **Video Editor** — Timeline editor with scenes, color grading, subtitles, effects
4. **Analytics** — Engagement predictions, caption/title optimization, posting times
5. **Platform Export** — Multi-platform resize, format conversion, thumbnail generation
6. **Settings** — API keys, brand customization, templates, notifications

## API Endpoints

- `POST /api/script/generate` — Generate video script
- `POST /api/video/create` — Create video from script
- `GET /api/media/search` — Search stock footage
- `POST /api/tts/generate` — Generate voiceover
- `POST /api/analytics/predict` — Get engagement predictions
- `POST /api/platform/resize` — Resize for platform
- `GET /api/health` — Server health check

## License

MIT
