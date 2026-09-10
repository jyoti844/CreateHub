import API from './api';

export const tweetService = {
  createTweet: async (content) => {
    const res = await API.post('/tweets', { content });
    return res.data;
  },

  getUserTweets: async (userId) => {
    const res = await API.get(`/tweets/user/${userId}`);
    return res.data;
  },

  updateTweet: async (tweetId, content) => {
    const res = await API.patch(`/tweets/${tweetId}`, { content });
    return res.data;
  },

  deleteTweet: async (tweetId) => {
    const res = await API.delete(`/tweets/${tweetId}`);
    return res.data;
  },
};
