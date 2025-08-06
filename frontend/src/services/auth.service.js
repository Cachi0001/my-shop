import api from './api';

export const authService = {
  // Admin registration
  register: async (adminData) => {
    const response = await api.post('/auth/register', adminData);
    return response.data;
  },

  // Admin login
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  // Admin logout
  logout: async () => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  // Get admin profile
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
};

