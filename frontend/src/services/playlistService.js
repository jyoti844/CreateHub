import API from './api';

export const playlistService = {
  createPlaylist: async (name, description) => {
    const res = await API.post('/playlists', { name, description });
    return res.data;
  },

  getUserPlaylists: async (userId) => {
    const res = await API.get(`/playlists/user/${userId}`);
    return res.data;
  },

  getPlaylistById: async (playlistId) => {
    const res = await API.get(`/playlists/${playlistId}`);
    return res.data;
  },

  addVideoToPlaylist: async (videoId, playlistId) => {
    const res = await API.patch(`/playlists/add/${videoId}/${playlistId}`);
    return res.data;
  },

  removeVideoFromPlaylist: async (videoId, playlistId) => {
    const res = await API.patch(`/playlists/remove/${videoId}/${playlistId}`);
    return res.data;
  },

  updatePlaylist: async (playlistId, name, description) => {
    const res = await API.patch(`/playlists/${playlistId}`, { name, description });
    return res.data;
  },

  deletePlaylist: async (playlistId) => {
    const res = await API.delete(`/playlists/${playlistId}`);
    return res.data;
  },
};
