import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://mock-backend-hintro.vercel.app'

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
})


const h = (userId) => ({ 'x-user-id': userId })

export const getProfile     = (userId)         => client.get('/api/auth/profile',          { headers: h(userId) }).then(r => r.data)
export const getDashboard   = (userId)         => client.get('/api/auth/dashboard',         { headers: h(userId) }).then(r => r.data)
export const getCallStats   = (userId)         => client.get('/api/call-sessions/stats',    { headers: h(userId) }).then(r => r.data)
export const getCallHistory = (userId, limit=10) => client.get(`/api/call-sessions?limit=${limit}`, { headers: h(userId) }).then(r => r.data)


export const fetchAllDashboardData = async (userId) => {
  const [profile, dashboard, stats, history] = await Promise.all([
    getProfile(userId),
    getDashboard(userId),
    getCallStats(userId),
    getCallHistory(userId, 10),
  ])
  return { profile, dashboard, stats, history }
}
