import axios from 'axios';
import type { CurrentUserInterface } from '../types/index';

const API_URL = 'http://localhost:4001/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    // The backend already includes 'Bearer ' in the token string, 
    // so we just pass it directly.
    config.headers.Authorization = token;
  }
  return config;
});

export const authApi = {
  getCurrentUser: () => api.get<CurrentUserInterface>('/user'),
  register: (data: any) => api.post<CurrentUserInterface>('/users', data),
  login: (data: any) => api.post<CurrentUserInterface>('/users/login', data),
  getBoards: () => api.get('/boards'), // Added this for the boards page
};

export default api;