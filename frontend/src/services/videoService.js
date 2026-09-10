import API from './api';

export const videoService = {
  getAllVideos: async (params = {}) => {
    const res = await API.get('/video', { params });
    return res.data;
  },

  publishVideo: async (formData) => {
    const res = await API.post('/video', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  getVideoById: async (videoId) => {
    const res = await API.get(`/video/${videoId}`);
    return res.data;
  },

  updateVideo: async (videoId, formData) => {
    const res = await API.patch(`/video/${videoId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  deleteVideo: async (videoId) => {
    const res = await API.delete(`/video/${videoId}`);
    return res.data;
  },

  togglePublishStatus: async (videoId) => {
    const res = await API.patch(`/video/toggle/publish/${videoId}`);
    return res.data;
  },
};
