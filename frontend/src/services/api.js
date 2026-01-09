import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '/api' })

export async function getSensors() {
  const res = await api.get('/sensors')
  return res.data.data
}

export async function getAnalytics() {
  const res = await api.get('/analytics')
  return res.data.data
}

export async function postPredict(payload) {
  const res = await api.post('/predict', payload)
  return res.data
}

export async function postChat(message) {
  const res = await api.post('/chat', { message })
  return res.data
}
