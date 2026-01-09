// Optional Vite middleware loader for development integration
// This file can be used to create a Vite dev server and mount it on Express in dev mode.

import { createServer as createViteServer } from 'vite'
import express from 'express'

export async function attachViteMiddleware(app: express.Express) {
  const vite = await createViteServer({ server: { middlewareMode: true } })
  app.use(vite.middlewares)
}
