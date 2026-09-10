import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Upload, LogOut, User, Video, Settings, PlaySquare } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Navbar = ({ onOpenUploadModal }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?query=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/');
    }
  };

  const handleLogout = async () => {
    setShowMenu(false);
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="logo-badge">CH</div>
        <span>create<span style={{ color: 'var(--accent-cyan)' }}>HUB</span></span>
      </Link>

      <form className="search-bar" onSubmit={handleSearch}>
        <Search className="search-icon" size={18} />
        <input
          type="text"
          className="search-input"
          placeholder="Search videos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </form>

      <div className="navbar-actions">
        {isAuthenticated ? (
          <>
            <button className="btn btn-primary btn-sm" onClick={onOpenUploadModal}>
              <Upload size={16} />
              <span>Upload</span>
            </button>

            <div style={{ position: 'relative' }}>
              <img
                src={user?.avatar || 'https://via.placeholder.com/150'}
                alt={user?.username}
                className="avatar-img"
                style={{ cursor: 'pointer' }}
                onClick={() => setShowMenu(!showMenu)}
              />

              {showMenu && (
                <div
                  style={{
                    position: 'absolute',
                    top: '120%',
                    right: 0,
                    width: '200px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.5rem',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 100,
                  }}
                >
                  <div
                    style={{
                      padding: '0.5rem',
                      borderBottom: '1px solid var(--border-color)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{user?.fullName}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>@{user?.username}</p>
                  </div>

                  <Link
                    to={`/c/${user?.username}`}
                    className="sidebar-nav-item"
                    onClick={() => setShowMenu(false)}
                    style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                  >
                    <User size={16} />
                    <span>Your Channel</span>
                  </Link>

                  <Link
                    to="/dashboard"
                    className="sidebar-nav-item"
                    onClick={() => setShowMenu(false)}
                    style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                  >
                    <Video size={16} />
                    <span>Creator Studio</span>
                  </Link>

                  <Link
                    to="/settings"
                    className="sidebar-nav-item"
                    onClick={() => setShowMenu(false)}
                    style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                  >
                    <Settings size={16} />
                    <span>Settings</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="sidebar-nav-item"
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '0.5rem 0.75rem',
                      fontSize: '0.85rem',
                      color: '#ef4444',
                    }}
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Link to="/login" className="btn btn-secondary btn-sm">
              Sign In
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
