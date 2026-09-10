import React from 'react';
import { Link } from 'react-router-dom';
import { formatDuration, formatCount, formatAgo } from '../utils/formatters';

const VideoCard = ({ video }) => {
  if (!video) return null;

  const owner = video.ownerDetails || video.owner || {};

  return (
    <div className="video-card">
      <Link to={`/video/${video._id}`} className="thumbnail-container">
        <img
          src={video.thumbnail || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'}
          alt={video.title}
          className="thumbnail-img"
        />
        {video.duration && <span className="duration-badge">{formatDuration(video.duration)}</span>}
      </Link>

      <div className="video-details">
        {owner.username ? (
          <Link to={`/c/${owner.username}`}>
            <img
              src={owner.avatar || 'https://via.placeholder.com/150'}
              alt={owner.username}
              className="avatar-img"
            />
          </Link>
        ) : (
          <div className="avatar-img" style={{ background: 'var(--bg-tertiary)' }} />
        )}

        <div className="video-meta">
          <Link to={`/video/${video._id}`} className="video-title" title={video.title}>
            {video.title}
          </Link>

          {owner.username && (
            <Link to={`/c/${owner.username}`} className="channel-name">
              {owner.fullName || owner.username}
            </Link>
          )}

          <div className="video-stats">
            <span>{formatCount(video.views)} views</span>
            <span style={{ margin: '0 4px' }}>•</span>
            <span>{formatAgo(video.createdAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
