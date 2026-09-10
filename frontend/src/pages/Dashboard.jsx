import React, { useState, useEffect } from 'react';
import { dashboardService } from '../services/dashboardService';
import { videoService } from '../services/videoService';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { Eye, Users, Video, ThumbsUp, Trash2, Edit, ToggleLeft, ToggleRight } from 'lucide-react';
import { formatCount, formatAgo } from '../utils/formatters';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, videosRes] = await Promise.all([
        dashboardService.getChannelStats(),
        dashboardService.getChannelVideos(),
      ]);
      setStats(statsRes.data);
      setVideos(videosRes.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch studio metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleTogglePublish = async (videoId) => {
    try {
      await videoService.togglePublishStatus(videoId);
      fetchDashboardData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to toggle publish status');
    }
  };

  const handleDeleteVideo = async (videoId) => {
    if (!window.confirm('Are you sure you want to delete this video?')) return;
    try {
      await videoService.deleteVideo(videoId);
      fetchDashboardData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete video');
    }
  };

  if (loading) return <LoadingSpinner message="Loading Creator Studio metrics..." />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '1.5rem' }}>Creator Studio Dashboard</h1>

      {/* Metrics Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
          marginBottom: '2rem',
        }}
      >
        <div className="video-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Total Views</span>
            <Eye size={20} color="var(--accent-primary)" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginTop: '0.5rem' }}>
            {formatCount(stats?.totalViews || 0)}
          </h2>
        </div>

        <div className="video-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Subscribers</span>
            <Users size={20} color="#ec4899" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginTop: '0.5rem' }}>
            {formatCount(stats?.totalSubscribers || 0)}
          </h2>
        </div>

        <div className="video-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Uploaded Videos</span>
            <Video size={20} color="#3b82f6" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginTop: '0.5rem' }}>
            {stats?.totalVideos || 0}
          </h2>
        </div>

        <div className="video-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Total Likes</span>
            <ThumbsUp size={20} color="#eab308" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginTop: '0.5rem' }}>
            {formatCount(stats?.totalLikes || 0)}
          </h2>
        </div>
      </div>

      {/* Videos Management Table */}
      <h2 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Uploaded Content</h2>

      {videos.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>You haven't uploaded any videos yet.</p>
      ) : (
        <div style={{ overflowX: 'auto', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem' }}>Video</th>
                <th style={{ padding: '1rem' }}>Views</th>
                <th style={{ padding: '1rem' }}>Uploaded</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {videos.map((vid) => (
                <tr key={vid._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem' }}>
                    <button
                      onClick={() => handleTogglePublish(vid._id)}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: vid.isPublished ? '#4ade80' : '#f87171' }}
                    >
                      {vid.isPublished ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                      <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>
                        {vid.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </button>
                  </td>
                  <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      style={{ width: '60px', height: '36px', objectFit: 'cover', borderRadius: '4px' }}
                    />
                    <span style={{ fontWeight: '600' }}>{vid.title}</span>
                  </td>
                  <td style={{ padding: '1rem' }}>{formatCount(vid.views)}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{formatAgo(vid.createdAt)}</td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <button
                      onClick={() => handleDeleteVideo(vid._id)}
                      style={{ color: '#ef4444', padding: '0.4rem' }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
