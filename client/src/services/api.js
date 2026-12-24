import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', withCredentials: true, headers: { 'X-Requested-With': 'CALOFY' } });
api.interceptors.response.use(r=>r,e=>{if(e.response?.data?.error?.message&&!e.response.data.message)e.response.data.message=e.response.data.error.message;return Promise.reject(e)});
export default api;
