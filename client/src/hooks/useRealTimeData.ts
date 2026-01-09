import { useEffect } from 'react'

export default function useRealTimeData(url: string, onMessage: (data: any) => void) {
  useEffect(() => {
    const ws = new WebSocket(url)
    ws.onmessage = (ev) => {
      try {
        const data = JSON.parse(ev.data)
        onMessage(data)
      } catch (e) {
        // ignore
      }
    }
    return () => ws.close()
  }, [url, onMessage])
}
