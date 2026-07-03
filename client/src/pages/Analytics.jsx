import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Eye,
  Heart,
  MessageSquare,
  Share,
  Clock,
  Target,
  Zap,
  ArrowUp,
  ArrowDown,
  Calendar,
  ThumbsUp,
  Users,
  Star,
  PenTool,
  Globe,
  Sparkles,
  CheckCircle,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import './Analytics.css';

const platformData = [
  { platform: 'YouTube', icon: '▶', views: '45.2K', engagement: '8.4%', bestTime: 'Tue 2:00 PM', score: 92, color: '#FF0000' },
  { platform: 'TikTok', icon: '♪', views: '128K', engagement: '15.2%', bestTime: 'Thu 7:00 PM', score: 88, color: '#00F2EA' },
  { platform: 'Instagram', icon: '📷', views: '32.1K', engagement: '6.8%', bestTime: 'Mon 11:00 AM', score: 85, color: '#E1306C' },
  { platform: 'Twitter/X', icon: '𝕏', views: '18.7K', engagement: '4.2%', bestTime: 'Wed 9:00 AM', score: 76, color: '#1DA1F2' },
];

const engagementPredictions = {
  views: { value: '52.4K', change: '+24%', trend: 'up' },
  likes: { value: '3.8K', change: '+18%', trend: 'up' },
  comments: { value: '842', change: '+32%', trend: 'up' },
  shares: { value: '1.2K', change: '+15%', trend: 'up' },
  watchTime: { value: '2:34', change: '+8%', trend: 'up' },
  ctr: { value: '6.8%', change: '-2%', trend: 'down' },
};

const captionSuggestions = [
  { text: '🚀 The future of video creation is HERE. AI does the heavy lifting, you bring the ideas. #AIVideo #ContentCreator', score: 94, reason: 'High emoji + hashtag engagement' },
  { text: 'What if creating videos took minutes instead of hours? We made it possible. 🎬✨', score: 91, reason: 'Question hook + strong CTA' },
  { text: 'Stop spending hours on video editing. AI handles scripts, footage, voiceovers, and editing automatically. The future is now.', score: 87, reason: 'Pain point focus + clear value' },
];

const titleSuggestions = [
  { text: 'This AI Creates ENTIRE Videos in 3 Minutes (Not Clickbait)', score: 96 },
  { text: 'I Let AI Make My Video From Scratch — Here\'s What Happened', score: 93 },
  { text: 'The End of Traditional Video Editing? AI Changes Everything', score: 90 },
  { text: 'How AI is Making Professional Videos Accessible to Everyone', score: 85 },
];

const bestPostingTimes = [
  { day: 'Mon', times: [{ hour: '11:00 AM', score: 82 }, { hour: '3:00 PM', score: 74 }] },
  { day: 'Tue', times: [{ hour: '2:00 PM', score: 92 }, { hour: '6:00 PM', score: 85 }] },
  { day: 'Wed', times: [{ hour: '9:00 AM', score: 78 }, { hour: '1:00 PM', score: 80 }] },
  { day: 'Thu', times: [{ hour: '7:00 PM', score: 95 }, { hour: '10:00 AM', score: 76 }] },
  { day: 'Fri', times: [{ hour: '12:00 PM', score: 88 }, { hour: '5:00 PM', score: 83 }] },
  { day: 'Sat', times: [{ hour: '10:00 AM', score: 72 }, { hour: '4:00 PM', score: 69 }] },
  { day: 'Sun', times: [{ hour: '11:00 AM', score: 68 }, { hour: '7:00 PM', score: 71 }] },
];

function Analytics() {
  const [selectedPlatform, setSelectedPlatform] = useState('YouTube');
  const [activeTab, setActiveTab] = useState('predictions');

  return (
    <div className="analytics">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header__title">
          <BarChart3 size={28} style={{ display: 'inline', marginRight: '12px', verticalAlign: 'middle' }} />
          Analytics & Predictions
        </div>
        <p className="page-header__description">
          AI-powered engagement predictions, caption optimization, and posting time recommendations.
        </p>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: 'var(--space-8)' }}>
        <button
          className={`tabs__tab ${activeTab === 'predictions' ? 'tabs__tab--active' : ''}`}
          onClick={() => setActiveTab('predictions')}
          id="tab-predictions"
        >
          <TrendingUp size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
          Predictions
        </button>
        <button
          className={`tabs__tab ${activeTab === 'captions' ? 'tabs__tab--active' : ''}`}
          onClick={() => setActiveTab('captions')}
          id="tab-captions"
        >
          <PenTool size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
          Captions & Titles
        </button>
        <button
          className={`tabs__tab ${activeTab === 'timing' ? 'tabs__tab--active' : ''}`}
          onClick={() => setActiveTab('timing')}
          id="tab-timing"
        >
          <Calendar size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
          Best Posting Times
        </button>
      </div>

      {/* Predictions Tab */}
      {activeTab === 'predictions' && (
        <div className="analytics__predictions animate-fade-in-up">
          {/* Engagement Stats */}
          <div className="analytics__section-title">
            <Sparkles size={20} color="var(--color-secondary)" />
            <h2>Predicted Engagement</h2>
            <span className="badge badge--success">AI Analysis</span>
          </div>

          <div className="grid grid--3" style={{ marginBottom: 'var(--space-8)' }}>
            {Object.entries(engagementPredictions).map(([key, data]) => {
              const icons = { views: Eye, likes: ThumbsUp, comments: MessageSquare, shares: Share, watchTime: Clock, ctr: Target };
              const labels = { views: 'Predicted Views', likes: 'Predicted Likes', comments: 'Predicted Comments', shares: 'Predicted Shares', watchTime: 'Avg Watch Time', ctr: 'Click-Through Rate' };
              const Icon = icons[key] || Eye;
              return (
                <div key={key} className="glass-card stat-card" id={`stat-${key}`}>
                  <div className={`stat-card__icon stat-card__icon--${data.trend === 'up' ? 'success' : 'accent'}`}>
                    <Icon size={22} />
                  </div>
                  <span className="stat-card__value">{data.value}</span>
                  <span className="stat-card__label">{labels[key]}</span>
                  <span className={`stat-card__change stat-card__change--${data.trend}`}>
                    {data.trend === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                    {data.change} vs avg
                  </span>
                </div>
              );
            })}
          </div>

          {/* Platform Breakdown */}
          <div className="analytics__section-title">
            <Globe size={20} color="var(--color-primary-light)" />
            <h2>Platform Breakdown</h2>
          </div>

          <div className="analytics__platforms">
            {platformData.map((p) => (
              <div
                key={p.platform}
                className={`glass-card analytics__platform-card ${selectedPlatform === p.platform ? 'analytics__platform-card--active' : ''}`}
                onClick={() => setSelectedPlatform(p.platform)}
                id={`platform-${p.platform.toLowerCase()}`}
              >
                <div className="analytics__platform-header">
                  <span className="analytics__platform-icon" style={{ color: p.color }}>{p.icon}</span>
                  <span className="analytics__platform-name">{p.platform}</span>
                  <div className="analytics__platform-score">
                    <span className="analytics__score-value" style={{ color: p.score >= 90 ? 'var(--color-success)' : p.score >= 80 ? 'var(--color-warning)' : 'var(--text-secondary)' }}>
                      {p.score}
                    </span>
                    <span className="analytics__score-label">/100</span>
                  </div>
                </div>
                <div className="analytics__platform-stats">
                  <div className="analytics__platform-stat">
                    <Eye size={14} />
                    <span>{p.views}</span>
                  </div>
                  <div className="analytics__platform-stat">
                    <Heart size={14} />
                    <span>{p.engagement}</span>
                  </div>
                  <div className="analytics__platform-stat">
                    <Clock size={14} />
                    <span>{p.bestTime}</span>
                  </div>
                </div>
                <div className="analytics__score-bar">
                  <div className="analytics__score-fill" style={{ width: `${p.score}%`, background: p.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Captions & Titles Tab */}
      {activeTab === 'captions' && (
        <div className="analytics__captions animate-fade-in-up">
          {/* Title Optimizer */}
          <div className="analytics__section-title">
            <Star size={20} color="var(--color-warning)" />
            <h2>AI Title Suggestions</h2>
          </div>

          <div className="analytics__suggestions" style={{ marginBottom: 'var(--space-8)' }}>
            {titleSuggestions.map((title, i) => (
              <div key={i} className="glass-card glass-card--static analytics__suggestion-card" id={`title-suggestion-${i}`}>
                <div className="analytics__suggestion-rank">#{i + 1}</div>
                <div className="analytics__suggestion-content">
                  <p className="analytics__suggestion-text">{title.text}</p>
                </div>
                <div className="analytics__suggestion-score">
                  <div className="analytics__circular-score">
                    <svg viewBox="0 0 36 36" className="analytics__circular-chart">
                      <path
                        className="analytics__circle-bg"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="analytics__circle"
                        strokeDasharray={`${title.score}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        style={{ stroke: title.score >= 90 ? 'var(--color-success)' : 'var(--color-primary)' }}
                      />
                    </svg>
                    <span className="analytics__circular-value">{title.score}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Caption Recommendations */}
          <div className="analytics__section-title">
            <PenTool size={20} color="var(--color-secondary)" />
            <h2>Caption Recommendations</h2>
          </div>

          <div className="analytics__suggestions">
            {captionSuggestions.map((caption, i) => (
              <div key={i} className="glass-card glass-card--static analytics__caption-card" id={`caption-suggestion-${i}`}>
                <div className="analytics__caption-header">
                  <span className="analytics__caption-score badge badge--success">
                    Score: {caption.score}/100
                  </span>
                  <span className="analytics__caption-reason badge badge--secondary">
                    {caption.reason}
                  </span>
                </div>
                <p className="analytics__caption-text">{caption.text}</p>
                <div className="analytics__caption-actions">
                  <button className="btn btn--ghost btn--sm">
                    <RefreshCw size={14} /> Regenerate
                  </button>
                  <button className="btn btn--primary btn--sm">
                    <CheckCircle size={14} /> Use This
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Description Optimizer */}
          <div className="analytics__section-title" style={{ marginTop: 'var(--space-8)' }}>
            <Zap size={20} color="var(--color-accent)" />
            <h2>Description Optimizer</h2>
          </div>

          <div className="glass-card glass-card--static" style={{ padding: 'var(--space-6)' }}>
            <textarea
              className="textarea"
              placeholder="Paste your video description here for AI optimization..."
              rows={4}
              id="description-input"
            />
            <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
              <button className="btn btn--primary" id="optimize-desc-btn">
                <Sparkles size={16} /> Optimize with AI
              </button>
              <button className="btn btn--ghost">
                <AlertCircle size={16} /> SEO Analysis
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Best Posting Times Tab */}
      {activeTab === 'timing' && (
        <div className="analytics__timing animate-fade-in-up">
          <div className="analytics__section-title">
            <Calendar size={20} color="var(--color-primary-light)" />
            <h2>Best Posting Times</h2>
            <span className="badge badge--primary">Based on AI analysis</span>
          </div>

          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-6)' }}>
            Optimal posting times based on audience engagement patterns and platform algorithms.
          </p>

          <div className="analytics__timing-grid">
            {bestPostingTimes.map((day) => (
              <div key={day.day} className="glass-card glass-card--static analytics__day-card">
                <h4 className="analytics__day-name">{day.day}</h4>
                {day.times.map((time, i) => (
                  <div key={i} className="analytics__time-slot">
                    <div className="analytics__time-info">
                      <Clock size={14} color="var(--color-primary-light)" />
                      <span className="analytics__time-value">{time.hour}</span>
                    </div>
                    <div className="analytics__time-score-bar">
                      <div
                        className="analytics__time-score-fill"
                        style={{
                          width: `${time.score}%`,
                          background: time.score >= 90 ? 'var(--color-success)' :
                                     time.score >= 80 ? 'var(--color-primary)' :
                                     time.score >= 70 ? 'var(--color-warning)' : 'var(--text-tertiary)',
                        }}
                      />
                    </div>
                    <span className="analytics__time-score-text">{time.score}%</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Quick Insight */}
          <div className="glass-card analytics__insight" style={{ marginTop: 'var(--space-8)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
              <Sparkles size={20} color="var(--color-secondary)" />
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--font-semibold)' }}>AI Insight</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              Based on your content type and target audience, <strong style={{ color: 'var(--color-success)' }}>Thursday at 7:00 PM</strong> shows the highest engagement potential with a 95% score. This aligns with peak mobile usage hours when your audience is most active. Consider scheduling your next video release during this window for maximum reach.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Analytics;
