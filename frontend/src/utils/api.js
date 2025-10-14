import axios from 'axios'


const API = axios.create({
baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
})


API.interceptors.request.use((cfg) => {
const token = localStorage.getItem('fm_token')
if (token) cfg.headers.Authorization = `Bearer ${token}`
return cfg
})