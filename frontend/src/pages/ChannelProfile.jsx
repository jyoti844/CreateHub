import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { authService } from '../services/authService';
import { subscriptionService } from '../services/subscriptionService';
import { videoService } from '../services/videoService';
import { tweetService } from '../services/tweetService';
import { playlistService } from '../services/playlistService';
import { useAuth } from '../hooks/useAuth';
import VideoCard from '../components/VideoCard';
import TweetItem from '../components/TweetItem';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { formatCount } from '../utils/formatters';
import { Video, MessageSquare, ListVideo } from 'lucide-react';

const ChannelProfile = () => {
  const { username } = useParams();
  const { user, isAuthenticated } = useAuth();

  const [channel, setChannel] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [activeTab, setActiveTab] = useState('videos');

  const [videos, setVideos] = useState([]);
  const [tweets, setTweets] = useState([]);
  const [playlists, setPlaylists] = useState([]);

  const [newTweet, setNewTweet] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchChannelData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await authService.getChannelProfile(username);
      const profile = res.data;
      setChannel(profile);
      setIsSubscribed(profile.isSubscribed);

      // Fetch channel content
      if (profile._id) {
        const [vRes, tRes, pRes] = await Promise.all([
          videoService.getAllVideos({ userId: profile._id }),
          tweetService.getUserTweets(profile._id),
          playlistService.getUserPlaylists(profile._id),
        ]);
        setVideos(vRes.data?.docs || vRes.data?.videos || (Array.isArray(vRes.data) ? vRes.data : []));
        setTweets(tRes.data || []);
        setPlaylists(pRes.data || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch channel profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChannelData();
  }, [username]);

  const handleToggleSubscribe = async () => {
    if (!isAuthenticated) return alert('Please login to subscribe');
    try {
      await subscriptionService.toggleSubscription(channel._id);
      setIsSubscribed(!isSubscribed);
      setChannel({
        ...channel,
        subscribersCount: isSubscribed ? channel.subscribersCount - 1 : channel.subscribersCount + 1,
      });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to toggle subscription');
    }
  };

  const handleCreateTweet = async (e) => {
    e.preventDefault();
    if (!newTweet.trim()) return;
    try {
      await tweetService.createTweet(newTweet);
      setNewTweet('');
      const tRes = await tweetService.getUserTweets(channel._id);
      setTweets(tRes.data || []);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to post tweet');
    }
  };

  if (loading) return <LoadingSpinner message="Fetching channel profile..." />;
  if (error) return <ErrorAlert message={error} />;
  if (!channel) return null;

  const isOwner = user?._id === channel._id;

  return (
    <div>
      {/* Cover Banner */}
      <div
        style={{
          width: '100%',
          height: '200px',
          background: channel.coverImage
            ? `url(${channel.coverImage}) center/cover no-repeat`
            : 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: '1.5rem',
        }}
      />

      {/* Header Info */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          marginBottom: '2rem',
          padding: '0 0.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <img
            src={channel.avatar || 'https://via.placeholder.com/150'}
            alt={channel.username}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid var(--bg-primary)',
              marginTop: '-40px',
              boxShadow: 'var(--shadow-lg)',
            }}
          />
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{channel.fullName}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>@{channel.username}</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
              {formatCount(channel.subscribersCount)} Subscribers • {formatCount(channel.channelsSubscribedToCount)} Subscribed
            </p>
          </div>
        </div>

        {!isOwner && (
          <button
            className={`btn ${isSubscribed ? 'btn-secondary' : 'btn-primary'}`}
            onClick={handleToggleSubscribe}
          >
            {isSubscribed ? 'Subscribed' : 'Subscribe'}
          </button>
        )}
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
        <button
          className={`sidebar-nav-item ${activeTab === 'videos' ? 'active' : ''}`}
          onClick={() => setActiveTab('videos')}
          style={{ padding: '0.75rem 1.25rem', borderRadius: 'var(--radius-md) var(--radius-md) 0 0' }}
        >
          <Video size={18} />
          <span>Videos ({videos.length})</span>
        </button>

        <button
          className={`sidebar-nav-item ${activeTab === 'tweets' ? 'active' : ''}`}
          onClick={() => setActiveTab('tweets')}
          style={{ padding: '0.75rem 1.25rem', borderRadius: 'var(--radius-md) var(--radius-md) 0 0' }}
        >
          <MessageSquare size={18} />
          <span>Community ({tweets.length})</span>
        </button>

        <button
          className={`sidebar-nav-item ${activeTab === 'playlists' ? 'active' : ''}`}
          onClick={() => setActiveTab('playlists')}
          style={{ padding: '0.75rem 1.25rem', borderRadius: 'var(--radius-md) var(--radius-md) 0 0' }}
        >
          <ListVideo size={18} />
          <span>Playlists ({playlists.length})</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'videos' && (
        videos.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No videos uploaded yet.</p>
        ) : (
          <div className="video-grid">
            {videos.map((vid) => (
              <VideoCard key={vid._id} video={vid} />
            ))}
          </div>
        )
      )}

      {activeTab === 'tweets' && (
        <div style={{ maxWidth: '700px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {isOwner && (
            <form onSubmit={handleCreateTweet} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <textarea
                className="form-control"
                rows={3}
                placeholder="Post a community update..."
                value={newTweet}
                onChange={(e) => setNewTweet(e.target.value)}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-primary btn-sm" disabled={!newTweet.trim()}>
                  Post Tweet
                </button>
              </div>
            </form>
          )}

          {tweets.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No community posts yet.</p>
          ) : (
            tweets.map((t) => (
              <TweetItem
                key={t._id}
                tweet={t}
                onTweetUpdated={() => {
                  tweetService.getUserTweets(channel._id).then((res) => setTweets(res.data || []));
                }}
              />
            ))
          )}
        </div>
      )}

      {activeTab === 'playlists' && (
        playlists.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No public playlists.</p>
        ) : (
          <div className="video-grid">
            {playlists.map((pl) => (
              <div
                key={pl._id}
                className="video-card"
                style={{ padding: '1.25rem', cursor: 'pointer' }}
                onClick={() => (window.location.href = `/playlists/${pl._id}`)}
              >
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.5rem' }}>{pl.name}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  {pl.description || 'No description'}
                </p>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
                  {pl.videos?.length || 0} Videos
                </span>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};

export default ChannelProfile;
