import React, { useState, useEffect } from 'react';
import { X, Plus, Check } from 'lucide-react';
import { playlistService } from '../services/playlistService';
import { useAuth } from '../hooks/useAuth';

const PlaylistModal = ({ videoId, isOpen, onClose }) => {
  const { user } = useAuth();
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const fetchPlaylists = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await playlistService.getUserPlaylists(user._id);
      setPlaylists(res.data || []);
    } catch (err) {
      console.error('Failed to fetch user playlists', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchPlaylists();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCreatePlaylist = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await playlistService.createPlaylist(name, description);
      setName('');
      setDescription('');
      setShowCreate(false);
      fetchPlaylists();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create playlist');
    }
  };

  const toggleVideoPlaylist = async (playlist) => {
    const hasVideo = playlist.videos?.includes(videoId);
    try {
      if (hasVideo) {
        await playlistService.removeVideoFromPlaylist(videoId, playlist._id);
      } else {
        await playlistService.addVideoToPlaylist(videoId, playlist._id);
      }
      fetchPlaylists();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update playlist');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Save Video to...</h3>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading playlists...</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
            {playlists.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                No playlists created yet. Create one below!
              </p>
            ) : (
              playlists.map((pl) => {
                const isSaved = pl.videos?.includes(videoId);
                return (
                  <div
                    key={pl._id}
                    onClick={() => toggleVideoPlaylist(pl)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem',
                      background: 'var(--bg-tertiary)',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: '600', fontSize: '0.95rem' }}>{pl.name}</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        {pl.videos?.length || 0} videos
                      </p>
                    </div>
                    {isSaved && <Check size={18} color="var(--accent-primary)" />}
                  </div>
                );
              })
            )}
          </div>
        )}

        {showCreate ? (
          <form onSubmit={handleCreatePlaylist} style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Playlist Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Description (Optional)</label>
              <textarea
                className="form-control"
                placeholder="Enter description"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowCreate(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                Create
              </button>
            </div>
          </form>
        ) : (
          <button
            className="btn btn-outline btn-sm"
            style={{ width: '100%' }}
            onClick={() => setShowCreate(true)}
          >
            <Plus size={16} />
            <span>Create New Playlist</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default PlaylistModal;
