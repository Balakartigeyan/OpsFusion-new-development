import { Server as HttpServer } from 'http'
import WebSocket, { WebSocketServer } from 'ws'

let wss: WebSocketServer | null = null

export function initWebsocket(server: HttpServer) {
  wss = new WebSocketServer({ server, path: '/ws' })

  wss.on('connection', (ws) => {
    console.log('ws client connected')
    ws.on('message', (data) => {
      // echo for now
      try {
        const msg = data.toString()
        console.log('ws recv', msg)
        ws.send(JSON.stringify({ echo: msg }))
      } catch (e) {
        // ignore
      }
    })
  })
}

export function broadcast(obj: any) {
  if (!wss) return
  const payload = JSON.stringify(obj)
  wss.clients.forEach((c) => {
    if (c.readyState === WebSocket.OPEN) {
      c.send(payload)
    }
  })
}
