import axios from 'axios'

const baseURL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

const client = () => {
  if (!baseURL) throw new Error('VITE_API_URL sozlanmagan. Backend manzilini Vercel Environment Variables ga kiriting.')
  return axios.create({ baseURL, timeout: 120_000, headers: { 'Content-Type': 'application/json' } })
}

export const login = async (credentials) => {
  const { data } = await client().post('/api/auth/login', credentials)
  return data
}

export const createApi = (token) => {
  if (!token) throw new Error('Sessiya tokeni topilmadi.')
  return axios.create({
    baseURL,
    timeout: 120_000,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  })
}

export const getApiError = (error) => {
  if (error.response?.data?.error) return error.response.data.error
  if (error.response?.status === 401) return 'Sessiya tugagan. Qayta tizimga kiring.'
  if (error.code === 'ERR_NETWORK') return 'Backend bilan aloqa yo‘q. API URL va CORS sozlamalarini tekshiring.'
  if (error.code === 'ECONNABORTED') return 'Server javob berishi kutilganidan uzoq davom etdi.'
  return error.message || 'Noma’lum xatolik yuz berdi.'
}
