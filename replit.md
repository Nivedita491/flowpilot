# FlowPilot AI

AI-powered productivity dashboard frontend built with React 19, Vite 8, Tailwind CSS 4, and React Router 7.

## How to run

```
cd frontend && npm run dev
```

The dev server runs on **port 5000**. The "Start application" workflow handles this automatically.

## Build & lint

```bash
cd frontend && npm run build   # production build → frontend/dist/
cd frontend && npm run lint    # oxlint
```

## Project structure

```
frontend/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── index.css          # Tailwind v4 base styles + CSS vars
    ├── routes/
    │   ├── paths.js           # PATHS constants
    │   └── AppRoutes.jsx      # React Router route tree
    ├── layouts/
    │   └── MainLayout.jsx     # App shell (sidebar, topbar, outlet)
    ├── pages/
    │   ├── Dashboard.jsx      # Full dashboard page
    │   ├── Tasks.jsx
    │   ├── Calendar.jsx
    │   ├── Documents.jsx
    │   ├── Analytics.jsx
    │   └── Settings.jsx
    ├── components/
    │   ├── ui/                # Base UI primitives
    │   ├── layout/            # Sidebar, Topbar, MobileSidebar
    │   ├── dashboard/         # All dashboard section components
    │   └── assistant/         # AI Assistant drawer
    └── data/
        └── dashboardData.js   # Mock data (no backend calls)
```

## Stack

- React 19 + Vite 8
- Tailwind CSS 4 (via @tailwindcss/vite plugin)
- React Router 7
- oxlint

## Backend

`backend/` is a FastAPI service. It is **not modified** by the frontend work and is not connected in this phase (no API calls).

## User preferences

- Premium productivity SaaS aesthetic: clean neutrals, single accent (#4f6ef7), compact cards, subtle borders
- No chart libraries — CSS/SVG charts only
- React state only — no backend API connections in this phase
