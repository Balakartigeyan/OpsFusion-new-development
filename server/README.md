OpsFusion - Express Application Layer (TypeScript)

Quick start

1. install deps

   cd server
   npm install

2. run in dev

   npm run dev

Notes
- The server is a minimal scaffold with placeholders for routes, storage and websocket logic.
- Configure Postgres via the `DATABASE_URL` env var before using `DatabaseStorage`.
- The AI and PLC modules are stubs; integrate real providers (Ollama, Modbus client, node-opcua) when ready.
