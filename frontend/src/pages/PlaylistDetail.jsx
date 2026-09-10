import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { playlistService } from '../services/playlistService';
import VideoCard from '../components/VideoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { Trash2, Edit3 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const PlaylistDetail = () => {
  const { playlistId } = useParams();
  const { user } = useAuth();
  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const fetchPlaylist = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await playlistService.getPlaylistById(playlistId);
      setPlaylist(res.data);
      setName(res.data.name);
      setDescription(res.data.description || '');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch playlist details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaylist();
  }, [playlistId]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await playlistService.updatePlaylist(playlistId, name, description);
      setIsEditing(false);
      fetchPlaylist();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update playlist');
    }
  };

  const handleRemoveVideo = async (videoId) => {
    try {
      await playlistService.removeVideoFromPlaylist(videoId, playlistId);
      fetchPlaylist();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to remove video');
    }
  };

  if (loading) return <LoadingSpinner message="Fetching playlist..." />;
  if (error) return <ErrorAlert message={error} />;
  if (!playlist) return null;

  const isOwner = user?._id === (playlist.owner?._id || playlist.owner);

  return (
    <div>
      <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '2rem', border: '1px solid var(--border-color)' }}>
        {isEditing ? (
          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label className="form-label">Playlist Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                Save
              </button>
            </div>
          </form>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '0.5rem' }}>{playlist.name}</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                {playlist.description || 'No description'}
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Created by @{playlist.owner?.username || 'user'} • {playlist.videos?.length || 0} videos
              </p>
            </div>

            {isOwner && (
              <button className="btn btn-secondary btn-sm" onClick={() => setIsEditing(true)}>
                <Edit3 size={16} />
                <span>Edit</span>
              </button>
            )}
          </div>
        )}
      </div>

      <h2 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Videos in Playlist</h2>

      {playlist.videos?.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No videos in this playlist yet.</p>
      ) : (
        <div className="video-grid">
          {playlist.videos.map((vid) => (
            <div key={vid._id} style={{ position: 'relative' }}>
              <VideoCard video={vid} />
              {isOwner && (
                <button
                  onClick={() => handleRemoveVideo(vid._id)}
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: 'rgba(239, 68, 68, 0.9)',
                    color: 'white',
                    padding: '6px',
                    borderRadius: '50%',
                    zIndex: 10,
                  }}
                  title="Remove from playlist"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlaylistDetail;
