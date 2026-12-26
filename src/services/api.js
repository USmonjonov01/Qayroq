import axios from 'axios'

const baseURL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

export const createApi = (accessKey) => {
  if (!baseURL) throw new Error('VITE_API_URL sozlanmagan. Backend manzilini .env yoki Vercel Environment Variables ga kiriting.')

  return axios.create({
    baseURL,
    timeout: 120_000,
    headers: {
      Authorization: `Bearer ${accessKey}`,
      'Content-Type': 'application/json',
    },
  })
}

export const getApiError = (error) => {
  if (error.response?.data?.error) return error.response.data.error
  if (error.response?.status === 401) return 'API kaliti noto‘g‘ri yoki muddati/qiymati o‘zgargan.'
  if (error.code === 'ERR_NETWORK') return 'Backend bilan aloqa yo‘q. API URL va CORS sozlamalarini tekshiring.'
  if (error.code === 'ECONNABORTED') return 'Server javob berishi kutilganidan uzoq davom etdi.'
  return error.message || 'Noma’lum xatolik yuz berdi.'
}
