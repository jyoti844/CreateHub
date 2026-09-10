import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { subscriptionService } from '../services/subscriptionService';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { Users } from 'lucide-react';

const Subscriptions = () => {
  const { user } = useAuth();
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSubscriptions = async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const res = await subscriptionService.getSubscribedChannels(user._id);
      setChannels(res.data?.subscribedChannels || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch subscriptions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, [user]);

  const handleUnsubscribe = async (channelId) => {
    try {
      await subscriptionService.toggleSubscription(channelId);
      fetchSubscriptions();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to unsubscribe');
    }
  };

  if (loading) return <LoadingSpinner message="Fetching subscribed channels..." />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div className="logo-badge" style={{ background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)' }}>
          <Users size={20} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Subscriptions</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{channels.length} channels subscribed</p>
        </div>
      </div>

      {channels.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>You haven't subscribed to any channels yet.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {channels.map((item) => {
            const channel = item.channel || {};
            return (
              <div
                key={item._id}
                className="video-card"
                style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
              >
                <Link to={`/c/${channel.username}`}>
                  <img
                    src={channel.avatar || 'https://via.placeholder.com/150'}
                    alt={channel.username}
                    style={{ width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover', marginBottom: '0.75rem' }}
                  />
                </Link>
                <Link to={`/c/${channel.username}`} style={{ fontWeight: '700', fontSize: '1rem' }}>
                  {channel.fullName || channel.username}
                </Link>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  @{channel.username}
                </p>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => handleUnsubscribe(channel._id)}
                >
                  Subscribed
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Subscriptions;
