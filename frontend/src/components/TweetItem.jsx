import React, { useState } from 'react';
import { ThumbsUp, Trash2, Edit3 } from 'lucide-react';
import { tweetService } from '../services/tweetService';
import { likeService } from '../services/likeService';
import { useAuth } from '../hooks/useAuth';
import { formatAgo } from '../utils/formatters';

const TweetItem = ({ tweet, onTweetUpdated }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(tweet.content);
  const isOwner = user?._id === tweet.owner;

  const handleUpdate = async () => {
    try {
      await tweetService.updateTweet(tweet._id, content);
      setIsEditing(false);
      onTweetUpdated();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update tweet');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this tweet?')) return;
    try {
      await tweetService.deleteTweet(tweet._id);
      onTweetUpdated();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete tweet');
    }
  };

  const handleLike = async () => {
    try {
      await likeService.toggleTweetLike(tweet._id);
      onTweetUpdated();
    } catch (err) {
      console.error('Failed to like tweet', err);
    }
  };

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {formatAgo(tweet.createdAt)}
        </span>
        {isOwner && (
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setIsEditing(!isEditing)}
              style={{ color: 'var(--text-muted)' }}
            >
              <Edit3 size={16} />
            </button>
            <button onClick={handleDelete} style={{ color: '#ef4444' }}>
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <textarea
            className="form-control"
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
            <button className="btn btn-primary btn-sm" onClick={handleUpdate}>
              Save
            </button>
          </div>
        </div>
      ) : (
        <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
          {tweet.content}
        </p>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.25rem' }}>
        <button
          onClick={handleLike}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--text-muted)',
            fontSize: '0.85rem',
          }}
        >
          <ThumbsUp size={16} />
          <span>Like</span>
        </button>
      </div>
    </div>
  );
};

export default TweetItem;
