import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ThumbsUp, Bookmark, Share2 } from 'lucide-react';
import { videoService } from '../services/videoService';
import { likeService } from '../services/likeService';
import { subscriptionService } from '../services/subscriptionService';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import CommentSection from '../components/CommentSection';
import PlaylistModal from '../components/PlaylistModal';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { formatCount, formatAgo } from '../utils/formatters';

const VideoDetail = () => {
  const { videoId } = useParams();
  const { user, isAuthenticated } = useAuth();

  const [video, setVideo] = useState(null);
  const [channel, setChannel] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);

  const fetchVideoDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await videoService.getVideoById(videoId);
      const videoData = res.data;
      setVideo(videoData);

      if (videoData?.owner) {
        // Fetch channel info if available
        try {
          const ownerId = typeof videoData.owner === 'object' ? videoData.owner._id : videoData.owner;
          const channelUser = typeof videoData.owner === 'object' ? videoData.owner : {};
          if (channelUser.username) {
            const channelRes = await authService.getChannelProfile(channelUser.username);
            setChannel(channelRes.data);
            setIsSubscribed(channelRes.data?.isSubscribed || false);
          }
        } catch (cErr) {
          console.warn('Channel profile fetch warning', cErr);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load video');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideoDetails();
  }, [videoId]);

  const handleToggleLike = async () => {
    if (!isAuthenticated) return alert('Please login to like videos');
    try {
      await likeService.toggleVideoLike(videoId);
      setIsLiked(!isLiked);
    } catch (err) {
      console.error('Failed to toggle video like', err);
    }
  };

  const handleToggleSubscribe = async () => {
    if (!isAuthenticated) return alert('Please login to subscribe');
    const channelId = channel?._id || (typeof video?.owner === 'object' ? video?.owner._id : video?.owner);
    if (!channelId) return;

    try {
      await subscriptionService.toggleSubscription(channelId);
      setIsSubscribed(!isSubscribed);
      if (channel) {
        setChannel({
          ...channel,
          subscribersCount: isSubscribed ? channel.subscribersCount - 1 : channel.subscribersCount + 1,
        });
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update subscription');
    }
  };

  if (loading) return <LoadingSpinner message="Loading video stream..." />;
  if (error) return <ErrorAlert message={error} />;
  if (!video) return null;

  const owner = channel || (typeof video.owner === 'object' ? video.owner : {});

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Video Player */}
      <div
        style={{
          width: '100%',
          aspectRatio: '16/9',
          background: '#000',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <video
          src={video.videoFile}
          controls
          autoPlay
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* Video Title & Actions */}
      <div style={{ marginTop: '1.25rem' }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: '700', lineHeight: '1.3' }}>{video.title}</h1>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginTop: '1rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-color)',
          }}
        >
          {/* Channel Details */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <Link to={owner.username ? `/c/${owner.username}` : '#'}>
              <img
                src={owner.avatar || 'https://via.placeholder.com/150'}
                alt={owner.username || 'channel'}
                className="avatar-img"
                style={{ width: '48px', height: '48px' }}
              />
            </Link>
            <div>
              <Link
                to={owner.username ? `/c/${owner.username}` : '#'}
                style={{ fontWeight: '700', fontSize: '1rem' }}
              >
                {owner.fullName || owner.username || 'Creator'}
              </Link>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {formatCount(owner.subscribersCount || 0)} subscribers
              </p>
            </div>

            {user?._id !== owner._id && owner._id && (
              <button
                className={`btn ${isSubscribed ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                style={{ marginLeft: '1rem' }}
                onClick={handleToggleSubscribe}
              >
                {isSubscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="btn btn-secondary btn-sm" onClick={handleToggleLike}>
              <ThumbsUp size={16} color={isLiked ? 'var(--accent-primary)' : 'currentColor'} />
              <span>Like</span>
            </button>

            {isAuthenticated && (
              <button className="btn btn-secondary btn-sm" onClick={() => setIsPlaylistOpen(true)}>
                <Bookmark size={16} />
                <span>Save</span>
              </button>
            )}
          </div>
        </div>

        {/* Video Description Box */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
            marginTop: '1rem',
          }}
        >
          <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            <span>{formatCount(video.views)} views</span>
            <span style={{ margin: '0 8px' }}>•</span>
            <span>{formatAgo(video.createdAt)}</span>
          </div>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
            {video.description}
          </p>
        </div>

        {/* Comments Section */}
        <CommentSection videoId={videoId} />
      </div>

      <PlaylistModal
        videoId={videoId}
        isOpen={isPlaylistOpen}
        onClose={() => setIsPlaylistOpen(false)}
      />
    </div>
  );
};

export default VideoDetail;
