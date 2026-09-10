import React, { useState, useEffect } from 'react';
import { likeService } from '../services/likeService';
import VideoCard from '../components/VideoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { ThumbsUp } from 'lucide-react';

const LikedVideos = () => {
  const [likedItems, setLikedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLikedVideos = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await likeService.getLikedVideos();
      setLikedItems(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch liked videos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLikedVideos();
  }, []);

  if (loading) return <LoadingSpinner message="Fetching your liked videos..." />;
  if (error) return <ErrorAlert message={error} />;

  // Extract video objects from like documents
  const videos = likedItems
    .map((item) => item.video)
    .filter((vid) => vid && typeof vid === 'object');

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div className="logo-badge" style={{ background: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)' }}>
          <ThumbsUp size={20} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Liked Videos</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{videos.length} videos saved</p>
        </div>
      </div>

      {videos.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>You haven't liked any videos yet.</p>
        </div>
      ) : (
        <div className="video-grid">
          {videos.map((vid) => (
            <VideoCard key={vid._id} video={vid} />
          ))}
        </div>
      )}
    </div>
  );
};

export default LikedVideos;
