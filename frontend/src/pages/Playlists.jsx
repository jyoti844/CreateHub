import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { playlistService } from '../services/playlistService';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { ListVideo, Plus, Trash2 } from 'lucide-react';

const Playlists = () => {
  const { user } = useAuth();
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const fetchPlaylists = async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const res = await playlistService.getUserPlaylists(user._id);
      setPlaylists(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch playlists');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaylists();
  }, [user]);

  const handleCreatePlaylist = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await playlistService.createPlaylist(name, description);
      setName('');
      setDescription('');
      setShowCreateModal(false);
      fetchPlaylists();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create playlist');
    }
  };

  const handleDeletePlaylist = async (id, e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!window.confirm('Delete this playlist?')) return;
    try {
      await playlistService.deletePlaylist(id);
      fetchPlaylists();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete playlist');
    }
  };

  if (loading) return <LoadingSpinner message="Fetching playlists..." />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Your Playlists</h1>
        <button className="btn btn-primary btn-sm" onClick={() => setShowCreateModal(true)}>
          <Plus size={16} />
          <span>New Playlist</span>
        </button>
      </div>

      {playlists.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
          <ListVideo size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>No playlists found.</p>
        </div>
      ) : (
        <div className="video-grid">
          {playlists.map((pl) => (
            <Link key={pl._id} to={`/playlists/${pl._id}`} className="video-card" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{pl.name}</h3>
                <button
                  onClick={(e) => handleDeletePlaylist(pl._id, e)}
                  style={{ color: '#ef4444' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                {pl.description || 'No description provided'}
              </p>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
                {pl.videos?.length || 0} Videos
              </span>
            </Link>
          ))}
        </div>
      )}

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title" style={{ marginBottom: '1.25rem' }}>Create Playlist</h3>
            <form onSubmit={handleCreatePlaylist}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Playlist title"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Playlist description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Playlists;
