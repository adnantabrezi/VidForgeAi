import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Zap,
  FileText,
  Film,
  BarChart3,
  Share2,
  Plus,
  Play,
  Clock,
  TrendingUp,
  Eye,
  Heart,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Video,
  Mic,
  Image,
  Wand2,
  Target,
  Layers,
  PenTool,
} from 'lucide-react';
import api from '../services/api';
import './Dashboard.css';

const quickActions = [
  {
    id: 'new-script',
    icon: PenTool,
    title: 'Generate Script',
    description: 'AI-powered script creation for any content type',
    color: 'var(--color-primary)',
    bg: 'rgba(108, 92, 231, 0.12)',
    path: '/scripts',
  },
  {
    id: 'create-video',
    icon: Video,
    title: 'Create Video',
    description: 'Auto-assemble scenes with stock footage & AI visuals',
    color: 'var(--color-secondary)',
    bg: 'rgba(0, 210, 255, 0.12)',
    path: '/editor',
  },
  {
    id: 'add-voiceover',
    icon: Mic,
    title: 'Add Voiceover',
    description: 'Text-to-speech narration with natural voices',
    color: 'var(--color-accent)',
    bg: 'rgba(255, 107, 107, 0.12)',
    path: '/editor',
  },
  {
    id: 'ai-edit',
    icon: Wand2,
    title: 'AI Auto-Edit',
    description: 'Smart pacing, color grading & subtitle generation',
    color: 'var(--color-success)',
    bg: 'rgba(0, 230, 118, 0.12)',
    path: '/editor',
  },
  {
    id: 'optimize',
    icon: Target,
    title: 'Optimize & Export',
    description: 'Platform-specific resizing & format conversion',
    color: 'var(--color-warning)',
    bg: 'rgba(255, 217, 61, 0.12)',
    path: '/export',
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'View Analytics',
    description: 'Engagement predictions & posting recommendations',
    color: 'var(--color-info)',
    bg: 'rgba(68, 138, 255, 0.12)',
    path: '/analytics',
  },
];

// We'll fetch real scripts instead of using dummy data

const workflowSteps = [
  { icon: FileText, label: 'Script', desc: 'AI generates your video script' },
  { icon: Image, label: 'Visuals', desc: 'Auto-find matching footage & images' },
  { icon: Mic, label: 'Voiceover', desc: 'Text-to-speech narration' },
  { icon: Wand2, label: 'Auto-Edit', desc: 'AI pacing, captions & effects' },
  { icon: Share2, label: 'Export', desc: 'Optimize for any platform' },
];

function Dashboard() {
  const navigate = useNavigate();
  const [hoveredAction, setHoveredAction] = useState(null);
  const [recentScripts, setRecentScripts] = useState([]);
  const [loadingScripts, setLoadingScripts] = useState(true);

  useEffect(() => {
    const fetchScripts = async () => {
      try {
        const response = await api.getScripts();
        if (response.scripts) {
          setRecentScripts(response.scripts);
        }
      } catch (error) {
        console.error('Failed to fetch scripts:', error);
      } finally {
        setLoadingScripts(false);
      }
    };
    fetchScripts();
  }, []);

  return (
    <div className="dashboard">
      {/* Hero Section */}
      <section className="dashboard__hero animate-fade-in-up">
        <div className="dashboard__hero-content">
          <div className="dashboard__hero-badge">
            <Sparkles size={14} />
            <span>AI-Powered Video Creation</span>
          </div>
          <h1 className="dashboard__hero-title">
            Create Stunning Videos
            <br />
            <span className="gradient-text">In Minutes, Not Hours</span>
          </h1>
          <p className="dashboard__hero-description">
            Generate scripts, assemble footage, add voiceovers, auto-edit, and export for any platform — all powered by AI.
          </p>
          <div className="dashboard__hero-actions">
            <button
              className="btn btn--primary btn--lg"
              id="start-new-project"
              onClick={() => navigate('/scripts')}
            >
              <Plus size={20} />
              New Project
            </button>
            <button
              className="btn btn--secondary btn--lg"
              id="watch-demo"
            >
              <Play size={20} />
              Watch Demo
            </button>
          </div>
        </div>
        <div className="dashboard__hero-visual">
          <div className="dashboard__hero-card">
            <div className="dashboard__hero-card-glow" />
            <div className="dashboard__hero-player">
              <div className="dashboard__hero-player-bar">
                <div className="dashboard__hero-player-dot" style={{ background: '#FF5F57' }} />
                <div className="dashboard__hero-player-dot" style={{ background: '#FFBD2E' }} />
                <div className="dashboard__hero-player-dot" style={{ background: '#28CA41' }} />
              </div>
              <div className="dashboard__hero-timeline">
                <div className="dashboard__hero-track dashboard__hero-track--1" />
                <div className="dashboard__hero-track dashboard__hero-track--2" />
                <div className="dashboard__hero-track dashboard__hero-track--3" />
                <div className="dashboard__hero-track dashboard__hero-track--4" />
              </div>
              <div className="dashboard__hero-playhead" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="dashboard__stats stagger-children animate-fade-in-up" style={{ animationDelay: '100ms' }}>
        <div className="glass-card stat-card">
          <div className="stat-card__icon stat-card__icon--primary">
            <Film size={22} />
          </div>
          <span className="stat-card__value">24</span>
          <span className="stat-card__label">Videos Created</span>
          <span className="stat-card__change stat-card__change--up">
            <TrendingUp size={12} /> +12% this week
          </span>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-card__icon stat-card__icon--secondary">
            <Eye size={22} />
          </div>
          <span className="stat-card__value">142K</span>
          <span className="stat-card__label">Total Views</span>
          <span className="stat-card__change stat-card__change--up">
            <TrendingUp size={12} /> +28% this month
          </span>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-card__icon stat-card__icon--accent">
            <Heart size={22} />
          </div>
          <span className="stat-card__value">8.7K</span>
          <span className="stat-card__label">Engagements</span>
          <span className="stat-card__change stat-card__change--up">
            <TrendingUp size={12} /> +15% this week
          </span>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-card__icon stat-card__icon--success">
            <Clock size={22} />
          </div>
          <span className="stat-card__value">47h</span>
          <span className="stat-card__label">Time Saved</span>
          <span className="stat-card__change stat-card__change--up">
            <TrendingUp size={12} /> vs manual editing
          </span>
        </div>
      </section>

      {/* Workflow Pipeline */}
      <section className="dashboard__workflow animate-fade-in-up" style={{ animationDelay: '200ms' }}>
        <h2 className="dashboard__section-title">
          <Layers size={22} />
          AI Workflow Pipeline
        </h2>
        <div className="dashboard__workflow-steps">
          {workflowSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <React.Fragment key={step.label}>
                <div className="dashboard__workflow-step glass-card glass-card--static">
                  <div className="dashboard__workflow-step-number">{i + 1}</div>
                  <Icon size={24} color="var(--color-primary-light)" />
                  <span className="dashboard__workflow-step-label">{step.label}</span>
                  <span className="dashboard__workflow-step-desc">{step.desc}</span>
                </div>
                {i < workflowSteps.length - 1 && (
                  <div className="dashboard__workflow-arrow">
                    <ArrowRight size={20} color="var(--text-tertiary)" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* Quick Actions Grid */}
      <section className="dashboard__actions animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <h2 className="dashboard__section-title">
          <Zap size={22} />
          Quick Actions
        </h2>
        <div className="grid grid--3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <div
                key={action.id}
                className="glass-card dashboard__action-card"
                onClick={() => navigate(action.path)}
                onMouseEnter={() => setHoveredAction(action.id)}
                onMouseLeave={() => setHoveredAction(null)}
                role="button"
                tabIndex={0}
                id={`action-${action.id}`}
              >
                <div
                  className="dashboard__action-icon"
                  style={{ background: action.bg }}
                >
                  <Icon size={24} color={action.color} />
                </div>
                <h3 className="dashboard__action-title">{action.title}</h3>
                <p className="dashboard__action-desc">{action.description}</p>
                <div className="dashboard__action-arrow">
                  <ArrowRight
                    size={18}
                    style={{
                      transform: hoveredAction === action.id ? 'translateX(4px)' : 'none',
                      transition: 'transform var(--transition-base)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Projects */}
      <section className="dashboard__recent animate-fade-in-up" style={{ animationDelay: '400ms' }}>
        <div className="dashboard__section-header">
          <h2 className="dashboard__section-title">
            <Clock size={22} />
            Recent Projects
          </h2>
          <button className="btn btn--ghost btn--sm">View All</button>
        </div>
        <div className="dashboard__projects-list">
          {loadingScripts ? (
            <div style={{ color: 'var(--text-secondary)', padding: '20px 0' }}>Loading your scripts...</div>
          ) : recentScripts.length === 0 ? (
            <div style={{ color: 'var(--text-secondary)', padding: '20px 0' }}>No scripts generated yet. Click "Generate Script" to start!</div>
          ) : (
            recentScripts.map((script) => (
              <div 
                key={script._id} 
                className="glass-card dashboard__project-card" 
                id={`project-${script._id}`}
                onClick={() => navigate('/editor', { state: { script } })}
                style={{ cursor: 'pointer' }}
              >
                <div className="dashboard__project-thumbnail">
                  <div className="dashboard__project-thumbnail-placeholder">
                    <Film size={24} color="var(--text-tertiary)" />
                  </div>
                  <div className="dashboard__project-duration">
                    <Clock size={10} />
                    {script.totalDuration || `${script.targetDuration}s`}
                  </div>
                </div>
                <div className="dashboard__project-info">
                  <h4 className="dashboard__project-title">{script.title || script.topic}</h4>
                  <div className="dashboard__project-meta">
                    <span className="badge badge--primary">Script Ready</span>
                    <span className="badge badge--accent">{script.contentType}</span>
                  </div>
                  <div className="dashboard__project-footer">
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                      {new Date(script.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
