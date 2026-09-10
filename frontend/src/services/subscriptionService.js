import API from './api';

export const subscriptionService = {
  toggleSubscription: async (channelId) => {
    const res = await API.post(`/subscriptions/c/${channelId}`);
    return res.data;
  },

  getUserChannelSubscribers: async (channelId) => {
    const res = await API.get(`/subscriptions/c/${channelId}`);
    return res.data;
  },

  getSubscribedChannels: async (subscriberId) => {
    const res = await API.get(`/subscriptions/u/${subscriberId}`);
    return res.data;
  },
};
