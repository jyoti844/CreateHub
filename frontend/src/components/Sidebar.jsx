import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ThumbsUp, History, ListVideo, Users, LayoutDashboard, Settings } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Sidebar = () => {
  const { isAuthenticated } = useAuth();

  const navItems = [
    { label: 'Home', icon: Home, path: '/' },
    { label: 'Liked Videos', icon: ThumbsUp, path: '/liked-videos', protected: true },
    { label: 'History', icon: History, path: '/history', protected: true },
    { label: 'Playlists', icon: ListVideo, path: '/playlists', protected: true },
    { label: 'Subscriptions', icon: Users, path: '/subscriptions', protected: true },
    { label: 'Studio', icon: LayoutDashboard, path: '/dashboard', protected: true },
    { label: 'Settings', icon: Settings, path: '/settings', protected: true },
  ];

  return (
    <aside className="sidebar">
      {navItems.map((item) => {
        if (item.protected && !isAuthenticated) return null;
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </aside>
  );
};

export default Sidebar;
