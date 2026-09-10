// Format video duration in seconds to MM:SS or HH:MM:SS
export const formatDuration = (seconds) => {
  if (!seconds || isNaN(seconds)) return '00:00';
  const secNum = parseInt(seconds, 10);
  const hours = Math.floor(secNum / 3600);
  const minutes = Math.floor((secNum - hours * 3600) / 60);
  const secs = secNum - hours * 3600 - minutes * 60;

  const paddedMins = minutes < 10 && hours > 0 ? `0${minutes}` : `${minutes}`;
  const paddedSecs = secs < 10 ? `0${secs}` : `${secs}`;

  return hours > 0 ? `${hours}:${paddedMins}:${paddedSecs}` : `${minutes}:${paddedSecs}`;
};

// Format view counts & subscriber numbers (e.g. 1.2K, 3.4M)
export const formatCount = (count) => {
  if (!count || isNaN(count)) return '0';
  const num = Number(count);
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};

// Format relative date (e.g. '2 hours ago', '3 days ago')
export const formatAgo = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  let interval = Math.floor(seconds / 31536000);
  if (interval >= 1) return `${interval} year${interval > 1 ? 's' : ''} ago`;

  interval = Math.floor(seconds / 2592000);
  if (interval >= 1) return `${interval} month${interval > 1 ? 's' : ''} ago`;

  interval = Math.floor(seconds / 86400);
  if (interval >= 1) return `${interval} day${interval > 1 ? 's' : ''} ago`;

  interval = Math.floor(seconds / 3600);
  if (interval >= 1) return `${interval} hour${interval > 1 ? 's' : ''} ago`;

  interval = Math.floor(seconds / 60);
  if (interval >= 1) return `${interval} minute${interval > 1 ? 's' : ''} ago`;

  return 'Just now';
};
