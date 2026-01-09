import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import routes from './routes'
import { initWebsocket } from './websocket'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api', routes)

const port = Number(process.env.PORT || 3000)
const server = app.listen(port, () => {
  console.log(`OpsFusion server running on http://localhost:${port}`)
})

// attach websocket server (shares http server)
initWebsocket(server)

export default server
