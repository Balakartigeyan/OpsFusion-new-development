# OpsFusion Client (TypeScript React)

This folder contains a Vite + React + TypeScript scaffold for the OpsFusion client.

Quick start (requires Node 18+):

```powershell
cd client
npm install
npm run dev
```

The dev server runs on port 5000 and proxies `/api` to `http://localhost:8000` by default.

Placeholders:
- `src/pages/*` contains route components (Dashboard, Alarms, Analytics, Forecasting, etc.)
- `src/components/*` contains UI primitives and panels
- `src/hooks/*` contains custom hooks (WebSocket, auth, toast)
- `src/lib/*` utilities and QueryClient

Next steps:
- Install UI library (Tailwind / shadcn/ui)
- Wire routing (React Router / Wouter)
- Replace placeholders with real components and connect to the Express API
