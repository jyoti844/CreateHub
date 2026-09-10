import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        padding: '1.5rem',
      }}
    >
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <div className="logo-badge" style={{ width: '48px', height: '48px', fontSize: '1.25rem' }}>CH</div>
        <span style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
          create<span style={{ color: 'var(--accent-cyan)' }}>HUB</span>
        </span>
      </Link>

      <div
        style={{
          width: '100%',
          maxWidth: '440px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.25rem',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
