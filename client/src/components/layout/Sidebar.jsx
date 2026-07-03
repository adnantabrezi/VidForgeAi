import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Film,
  BarChart3,
  Share2,
  Settings,
  Zap,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  HelpCircle,
} from 'lucide-react';

const navItems = [
  {
    section: 'Create',
    items: [
      { path: '/', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/scripts', label: 'Script Generator', icon: FileText },
      { path: '/editor', label: 'Video Editor', icon: Film },
    ],
  },
  {
    section: 'Optimize',
    items: [
      { path: '/analytics', label: 'Analytics', icon: BarChart3 },
      { path: '/export', label: 'Platform Export', icon: Share2 },
    ],
  },
  {
    section: 'System',
    items: [
      { path: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

function Sidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}
      style={collapsed ? { width: '72px' } : {}}
    >
      {/* Logo */}
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <Zap size={22} color="#fff" />
        </div>
        {!collapsed && <span className="sidebar__logo-text">VidForge AI</span>}
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        {navItems.map((section) => (
          <div key={section.section}>
            {!collapsed && (
              <div className="sidebar__section-title">{section.section}</div>
            )}
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`sidebar__link ${
                    isActive ? 'sidebar__link--active' : ''
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className="sidebar__link-icon" size={20} />
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar__footer">
        {!collapsed && (
          <div
            className="glass-card glass-card--static"
            style={{
              padding: 'var(--space-4)',
              marginBottom: 'var(--space-3)',
              background: 'linear-gradient(135deg, rgba(108,92,231,0.15) 0%, rgba(0,210,255,0.1) 100%)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
              <Sparkles size={16} color="var(--color-secondary)" />
              <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', color: 'var(--color-secondary)' }}>
                AI Credits
              </span>
            </div>
            <div className="progress" style={{ marginBottom: 'var(--space-2)' }}>
              <div className="progress__bar" style={{ width: '72%' }}></div>
            </div>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
              72 / 100 credits remaining
            </span>
          </div>
        )}
        <button
          className="btn btn--ghost"
          onClick={() => setCollapsed(!collapsed)}
          style={{ width: '100%', justifyContent: collapsed ? 'center' : 'flex-start' }}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
