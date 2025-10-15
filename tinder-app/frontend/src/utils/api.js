import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// Profile APIs
export const profileAPI = {
  getProfile: (id) => api.get(`/profile/${id}`),
  updateProfile: (data) => api.put('/profile', data),
  deleteProfile: () => api.delete('/profile'),
};

// Connection APIs
export const connectionAPI = {
  getDiscoverUsers: () => api.get('/connections/discover'),
  likeUser: (userId) => api.post(`/connections/like/${userId}`),
  dislikeUser: (userId) => api.post(`/connections/dislike/${userId}`),
  getMatches: () => api.get('/connections/matches'),
  sendConnectionRequest: (userId) => api.post(`/connections/request/${userId}`),
  getConnectionRequests: () => api.get('/connections/requests'),
  respondToRequest: (requestId, action) => api.put(`/connections/request/${requestId}`, { action }),
  unmatch: (userId) => api.delete(`/connections/match/${userId}`),
};

export default api;
