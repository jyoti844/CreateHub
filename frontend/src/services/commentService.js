import API from './api';

export const commentService = {
  getVideoComments: async (videoId, page = 1, limit = 10) => {
    const res = await API.get(`/comments/${videoId}`, { params: { page, limit } });
    return res.data;
  },

  addComment: async (videoId, content) => {
    const res = await API.post(`/comments/${videoId}`, { content });
    return res.data;
  },

  updateComment: async (commentId, content) => {
    const res = await API.patch(`/comments/c/${commentId}`, { content });
    return res.data;
  },

  deleteComment: async (commentId) => {
    const res = await API.delete(`/comments/c/${commentId}`);
    return res.data;
  },
};
