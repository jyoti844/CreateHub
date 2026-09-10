import React, { useState, useEffect } from 'react';
import { authService } from '../services/authService';
import VideoCard from '../components/VideoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { History } from 'lucide-react';

const WatchHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await authService.getWatchHistory();
      setHistory(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch watch history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  if (loading) return <LoadingSpinner message="Loading watch history..." />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div className="logo-badge" style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)' }}>
          <History size={20} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Watch History</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{history.length} videos viewed</p>
        </div>
      </div>

      {history.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>No watch history found.</p>
        </div>
      ) : (
        <div className="video-grid">
          {history.map((vid) => (
            <VideoCard key={vid._id} video={vid} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WatchHistory;
