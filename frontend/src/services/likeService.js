import API from './api';

export const likeService = {
  toggleVideoLike: async (videoId) => {
    const res = await API.post(`/likes/toggle/v/${videoId}`);
    return res.data;
  },

  toggleCommentLike: async (commentId) => {
    const res = await API.post(`/likes/toggle/c/${commentId}`);
    return res.data;
  },

  toggleTweetLike: async (tweetId) => {
    const res = await API.post(`/likes/toggle/t/${tweetId}`);
    return res.data;
  },

  getLikedVideos: async () => {
    const res = await API.get('/likes/videos');
    return res.data;
  },
};
