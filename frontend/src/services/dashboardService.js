import API from './api';

export const dashboardService = {
  getChannelStats: async () => {
    const res = await API.get('/dashboard/stats');
    return res.data;
  },

  getChannelVideos: async () => {
    const res = await API.get('/dashboard/videos');
    return res.data;
  },
};
