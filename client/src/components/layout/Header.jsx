import React from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, User, Menu } from 'lucide-react';

const pageTitles = {
  '/': 'Dashboard',
  '/scripts': 'Script Generator',
  '/editor': 'Video Editor',
  '/analytics': 'Analytics',
  '/export': 'Platform Export',
  '/settings': 'Settings',
};

function Header() {
  const location = useLocation();
  const currentTitle = pageTitles[location.pathname] || 'VidForge AI';

  return (
    <header className="header">
      <div className="header__left">
        <button className="btn btn--ghost btn--icon mobile-menu-btn" id="mobile-menu-toggle">
          <Menu size={20} />
        </button>
        <div className="header__breadcrumb">
          <span style={{ color: 'var(--color-primary-light)' }}>VidForge</span>
          <span className="header__breadcrumb-sep">/</span>
          <span style={{ color: 'var(--text-primary)' }}>{currentTitle}</span>
        </div>
      </div>

      <div className="header__right">
        <div className="header__search">
          <Search className="header__search-icon" size={16} />
          <input
            type="text"
            className="header__search-input"
            placeholder="Search projects, scripts, videos..."
            id="global-search"
          />
        </div>

        <button className="btn btn--ghost btn--icon" id="notifications-btn" style={{ position: 'relative' }}>
          <Bell size={20} />
          <span
            style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '8px',
              height: '8px',
              background: 'var(--color-accent)',
              borderRadius: '50%',
              border: '2px solid var(--bg-base)',
            }}
          />
        </button>

        <button
          className="btn btn--ghost"
          id="user-profile-btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            padding: 'var(--space-2) var(--space-3)',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <User size={16} color="#fff" />
          </div>
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>
            Creator
          </span>
        </button>
      </div>
    </header>
  );
}

export default Header;
