import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { videoService } from '../services/videoService';
import VideoCard from '../components/VideoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import Pagination from '../components/Pagination';

const Home = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';

  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchVideos = async (currentPage = 1, searchQuery = query) => {
    setLoading(true);
    setError(null);
    try {
      const res = await videoService.getAllVideos({
        page: currentPage,
        limit: 12,
        query: searchQuery,
      });
      const data = res.data;
      setVideos(data.docs || data.videos || (Array.isArray(data) ? data : []));
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch videos. Make sure you are logged in.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos(page, query);
  }, [page, query]);

  useEffect(() => {
    const handleVideoUploaded = () => fetchVideos(1, query);
    window.addEventListener('video-uploaded', handleVideoUploaded);
    return () => window.removeEventListener('video-uploaded', handleVideoUploaded);
  }, [query]);

  return (
    <div>
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>
          {query ? `Search Results for "${query}"` : 'Explore Videos'}
        </h1>
      </div>

      <ErrorAlert message={error} onClose={() => setError(null)} />

      {loading ? (
        <LoadingSpinner message="Fetching latest videos..." />
      ) : videos.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            No videos found.
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Upload a video or try searching for something else!
          </p>
        </div>
      ) : (
        <>
          <div className="video-grid">
            {videos.map((video) => (
              <VideoCard key={video._id} video={video} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(newPage) => setPage(newPage)}
          />
        </>
      )}
    </div>
  );
};

export default Home;
