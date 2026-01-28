import axios from 'axios';

const api = axios.create({
  baseURL: 'https://sua-api.com/api',
  timeout: 10000,
});

export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
};

export const athletesApi = {
  getAll: () => api.get('/athletes'),
  getById: (id) => api.get(`/athletes/${id}`),
};

export const teamsApi = {
  getAll: () => api.get('/teams'),
};

export const coachesApi = {
  getAll: () => api.get('/coaches'),
};

export const competitionsApi = {
  getAll: () => api.get('/competitions'),
};

export const rankingsApi = {
  getAll: () => api.get('/rankings'),
};