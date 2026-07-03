# AI Video Content Creator & Auto-Editor — System Definition & Progress Tracker

## System Overview

**Project Name:** VidForge AI  
**Description:** A comprehensive AI-powered video content creation and auto-editing platform built with React, Node.js, Claude API, FFmpeg, and various AI/media APIs.  
**Architecture:** Monorepo with React frontend (Vite) + Express.js backend + FFmpeg processing pipeline  

---

## Architecture

```
vidforge-ai/
├── client/                    # React Frontend (Vite)
│   ├── public/
│   ├── src/
│   │   ├── assets/            # Static assets, logos, icons
│   │   ├── components/        # Reusable UI components
│   │   │   ├── common/        # Buttons, inputs, modals, loaders
│   │   │   ├── layout/        # Header, Sidebar, Footer
│   │   │   ├── script/        # Script generation components
│   │   │   ├── video/         # Video preview, timeline, editor
│   │   │   ├── analytics/     # Charts, predictions, insights
│   │   │   └── platform/      # Platform optimization components
│   │   ├── pages/             # Page-level components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ScriptGenerator.jsx
│   │   │   ├── VideoEditor.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── PlatformExport.jsx
│   │   │   └── Settings.jsx
│   │   ├── hooks/             # Custom React hooks
│   │   ├── context/           # React context providers
│   │   ├── services/          # API service layer
│   │   ├── utils/             # Utility functions
│   │   ├── styles/            # Global CSS, design tokens
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                    # Node.js Backend (Express)
│   ├── src/
│   │   ├── routes/            # API route handlers
│   │   │   ├── script.js      # Script generation endpoints
│   │   │   ├── video.js       # Video creation/editing endpoints
│   │   │   ├── media.js       # Stock footage, images, music
│   │   │   ├── tts.js         # Text-to-speech endpoints
│   │   │   ├── analytics.js   # Analytics & predictions
│   │   │   ├── platform.js    # Platform optimization
│   │   │   └── export.js      # Export & download endpoints
│   │   ├── services/          # Business logic layer
│   │   │   ├── claude.js      # Claude API integration
│   │   │   ├── ffmpeg.js      # FFmpeg processing pipeline
│   │   │   ├── tts.js         # Text-to-speech service
│   │   │   ├── imageGen.js    # AI image generation
│   │   │   ├── stockMedia.js  # Stock footage/music finder
│   │   │   ├── subtitles.js   # Subtitle/caption generation
│   │   │   ├── analytics.js   # AI analytics engine
│   │   │   └── platform.js    # Platform optimization logic
│   │   ├── middleware/        # Express middleware
│   │   ├── utils/             # Server utilities
│   │   ├── config/            # Configuration files
│   │   └── index.js           # Server entry point
│   ├── uploads/               # Temporary file uploads
│   ├── output/                # Generated video output
│   └── package.json
│
├── .agents/
│   └── AGENTS.md              # This file
├── .env.example               # Environment variable template
├── package.json               # Root package.json (workspaces)
└── README.md
```

---

## Core Modules

### 1. Script Generation Engine
- **AI Provider:** Claude API (Anthropic)
- **Capabilities:**
  - Story-driven scripts (narrative arcs, hooks, CTAs)
  - Educational content (structured lessons, explainers)
  - Marketing videos (product demos, testimonials, ads)
  - Multiple variations per prompt
  - Scene-by-scene breakdown with visual cues
- **Output Format:** JSON with scenes, narration, visual descriptions, timing

### 2. Video Creation Pipeline
- **Stock Footage:** Pexels API (free, no API key barriers)
- **AI Image Generation:** Placeholder-based with DALL-E/Stable Diffusion ready integration
- **Text-to-Speech:** Web Speech API (browser) + server-side TTS options
- **Background Music:** Royalty-free music library integration
- **Transitions:** FFmpeg-powered transitions (fade, dissolve, slide, zoom)
- **Effects:** Color overlays, ken burns, text animations

### 3. Auto-Editing Engine
- **Pacing:** AI-driven scene duration based on narration length
- **Color Grading:** FFmpeg LUT-based color grading presets
- **Subtitles:** Auto-generated SRT/VTT from script narration
- **Closed Captions:** Accessibility-compliant caption generation
- **Watermarks:** Configurable position, opacity, and branding

### 4. Customization System
- **Templates:** Pre-built templates (corporate, social, educational, cinematic)
- **Branding:** Custom colors, logos, fonts, intro/outro
- **Style Presets:** Visual style configurations (modern, vintage, minimal, bold)
- **Duration:** Target duration with auto-pacing adjustment

### 5. Platform Optimization
- **Resizing:** Auto-resize for YouTube (16:9), TikTok (9:16), Instagram (1:1, 4:5, 9:16), Twitter (16:9)
- **Format Conversion:** MP4, WebM, MOV output formats
- **Recommendations:** Platform-specific best practices
- **Thumbnails:** AI-generated thumbnail suggestions

### 6. Analytics Engine
- **View Prediction:** ML-based view count estimation
- **Engagement:** Predicted likes, comments, shares
- **Caption Analysis:** Caption effectiveness scoring
- **Title/Description:** SEO-optimized suggestions
- **Posting Time:** Optimal posting schedule recommendations

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 + Vite | UI Framework |
| Styling | Vanilla CSS | Custom design system |
| Backend | Express.js (Node.js) | API Server |
| AI Scripts | Claude API (Anthropic) | Script generation |
| Video Processing | FFmpeg (fluent-ffmpeg) | Video editing pipeline |
| TTS | Web Speech API / gTTS | Voiceover generation |
| Stock Media | Pexels API | Stock footage & images |
| Image Gen | Canvas API + AI ready | Visual content creation |
| State Management | React Context + Hooks | Client state |
| Routing | React Router v6 | Client-side routing |

---

## Design System

### Color Palette
- **Primary:** `#6C5CE7` (Electric Purple)
- **Secondary:** `#00D2FF` (Cyan)
- **Accent:** `#FF6B6B` (Coral)
- **Success:** `#00E676` (Neon Green)
- **Warning:** `#FFD93D` (Amber)
- **Background Dark:** `#0A0A1B` (Deep Space)
- **Surface:** `#141432` (Dark Surface)
- **Surface Light:** `#1E1E4A` (Elevated Surface)
- **Text Primary:** `#FFFFFF`
- **Text Secondary:** `#A0A0C0`

### Typography
- **Headings:** Inter (700, 600)
- **Body:** Inter (400, 500)
- **Code/Mono:** JetBrains Mono

### UI Principles
- Dark mode first (cinematic feel)
- Glassmorphism cards with backdrop blur
- Smooth micro-animations (200-400ms)
- Gradient accents on interactive elements
- Responsive grid layout
- Accessible contrast ratios

---

## API Endpoints

### Script Generation
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/script/generate` | Generate video script |
| POST | `/api/script/variations` | Generate script variations |
| GET | `/api/script/:id` | Get saved script |
| PUT | `/api/script/:id` | Update script |

### Video Creation
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/video/create` | Create video from script |
| POST | `/api/video/preview` | Generate video preview |
| GET | `/api/video/:id/status` | Get processing status |
| GET | `/api/video/:id/download` | Download finished video |

### Media
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/media/search` | Search stock footage |
| POST | `/api/media/upload` | Upload custom media |
| POST | `/api/media/generate-image` | Generate AI image |
| GET | `/api/media/music` | Get music library |

### Text-to-Speech
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tts/generate` | Generate voiceover |
| GET | `/api/tts/voices` | List available voices |

### Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/analytics/predict` | Get video predictions |
| POST | `/api/analytics/optimize` | Optimize title/description |
| GET | `/api/analytics/best-time` | Best posting times |

### Platform Export
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/platform/resize` | Resize for platform |
| POST | `/api/platform/thumbnail` | Generate thumbnail |
| GET | `/api/platform/specs` | Platform specifications |

---

## Progress Tracker

### Phase 1: Foundation ⬜
- [ ] Project scaffolding (Vite + Express monorepo)
- [ ] Design system & global styles
- [ ] Layout components (Header, Sidebar, Main)
- [ ] Routing setup
- [ ] Dashboard page (landing hub)

### Phase 2: Script Generation ⬜
- [ ] Claude API integration (backend service)
- [ ] Script generation UI (prompt input, options)
- [ ] Script preview & editing
- [ ] Multiple variations support
- [ ] Script template types (story, educational, marketing)

### Phase 3: Video Creation Pipeline ⬜
- [ ] FFmpeg service setup
- [ ] Stock footage search (Pexels API)
- [ ] Scene assembly pipeline
- [ ] Text-to-speech integration
- [ ] Background music selection
- [ ] Transitions & effects engine

### Phase 4: Auto-Editing ⬜
- [ ] Auto-pacing algorithm
- [ ] Color grading presets
- [ ] Subtitle generation (SRT/VTT)
- [ ] Closed caption support
- [ ] Watermark overlay

### Phase 5: Customization ⬜
- [ ] Template system
- [ ] Brand settings (colors, logo)
- [ ] Style preference engine
- [ ] Duration control

### Phase 6: Platform Optimization ⬜
- [ ] Multi-platform resize engine
- [ ] Format conversion
- [ ] Platform recommendations
- [ ] Thumbnail generator

### Phase 7: Analytics ⬜
- [ ] View count predictor
- [ ] Engagement predictor
- [ ] Caption analyzer
- [ ] Title/description optimizer
- [ ] Best posting time calculator

### Phase 8: Polish & Integration ⬜
- [ ] End-to-end workflow integration
- [ ] Error handling & loading states
- [ ] Responsive design audit
- [ ] Performance optimization
- [ ] Documentation

---

## Rules & Conventions

### Code Style
- Use functional React components with hooks
- Use `async/await` for all asynchronous operations
- Use descriptive variable and function names
- Components use PascalCase, utilities use camelCase
- CSS classes use BEM-like naming: `component__element--modifier`
- All API calls go through the services layer
- Error boundaries around major page sections

### File Naming
- Components: `PascalCase.jsx`
- Utilities: `camelCase.js`
- Styles: `component-name.css` or `styles/global.css`
- Routes: `lowercase.js`
- Services: `camelCase.js`

### Git Conventions
- Commit messages: `type(scope): description`
- Types: feat, fix, refactor, style, docs, test, chore

### Environment Variables
- `ANTHROPIC_API_KEY` — Claude API key
- `PEXELS_API_KEY` — Pexels stock media API key
- `PORT` — Server port (default: 3001)
- `NODE_ENV` — Environment (development/production)
- `VITE_API_URL` — Frontend API base URL

---

*Last updated: 2026-07-03*
