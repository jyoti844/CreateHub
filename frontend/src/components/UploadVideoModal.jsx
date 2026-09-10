import React, { useState } from 'react';
import { X, UploadCloud } from 'lucide-react';
import { videoService } from '../services/videoService';
import ErrorAlert from './ErrorAlert';

const UploadVideoModal = ({ isOpen, onClose, onVideoUploaded }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!videoFile || !thumbnail || !title.trim() || !description.trim()) {
      setError('All fields and files are required.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('videoFile', videoFile);
    formData.append('thumbnail', thumbnail);

    setLoading(true);
    setError(null);
    try {
      await videoService.publishVideo(formData);
      setTitle('');
      setDescription('');
      setVideoFile(null);
      setThumbnail(null);
      onClose();
      if (onVideoUploaded) onVideoUploaded();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to publish video');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <h3 className="modal-title">Upload Video</h3>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        <ErrorAlert message={error} onClose={() => setError(null)} />

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Video Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="Title of your video"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows={3}
              placeholder="Tell viewers about your video"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Video File</label>
            <input
              type="file"
              accept="video/*"
              className="form-control"
              onChange={(e) => setVideoFile(e.target.files[0])}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Thumbnail Image</label>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={(e) => setThumbnail(e.target.files[0])}
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <UploadCloud size={18} />
              <span>{loading ? 'Uploading...' : 'Publish Video'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadVideoModal;
