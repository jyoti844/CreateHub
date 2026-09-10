import API from './api';

export const authService = {
  register: async (formData) => {
    const res = await API.post('/users/register', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  login: async (credentials) => {
    const res = await API.post('/users/login', credentials);
    return res.data;
  },

  logout: async () => {
    const res = await API.post('/users/logout');
    return res.data;
  },

  getCurrentUser: async () => {
    const res = await API.get('/users/current-user');
    return res.data;
  },

  changePassword: async (data) => {
    const res = await API.post('/users/change-password', data);
    return res.data;
  },

  updateAccountDetails: async (data) => {
    const res = await API.patch('/users/update-account', data);
    return res.data;
  },

  updateAvatar: async (formData) => {
    const res = await API.patch('/users/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  updateCoverImage: async (formData) => {
    const res = await API.post('/users/cover-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  getChannelProfile: async (username) => {
    const res = await API.get(`/users/c/${username}`);
    return res.data;
  },

  getWatchHistory: async () => {
    const res = await API.get('/users/history');
    return res.data;
  },
};
