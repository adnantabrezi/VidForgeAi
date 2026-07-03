import React, { useState } from 'react';
import {
  Share2,
  Monitor,
  Smartphone,
  Square,
  RectangleHorizontal,
  RectangleVertical,
  Download,
  Image,
  Zap,
  CheckCircle,
  ArrowRight,
  Film,
  Clock,
  Settings,
  Sparkles,
  Crop,
  FileVideo,
  Palette,
  Globe,
} from 'lucide-react';
import './PlatformExport.css';

const platforms = [
  {
    id: 'youtube',
    name: 'YouTube',
    icon: '▶',
    color: '#FF0000',
    specs: { resolution: '1920×1080', aspect: '16:9', format: 'MP4', maxSize: '256GB', maxDuration: '12h' },
    recommendations: ['Add end screen with subscribe button', 'Include chapters for navigation', 'Use custom thumbnail (1280×720)', 'Add cards for cross-promotion'],
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: '♪',
    color: '#00F2EA',
    specs: { resolution: '1080×1920', aspect: '9:16', format: 'MP4', maxSize: '287MB', maxDuration: '10m' },
    recommendations: ['Keep under 60s for best engagement', 'Use trending sounds', 'Add text overlay hooks in first 2s', 'Vertical format is mandatory'],
  },
  {
    id: 'instagram-reel',
    name: 'Instagram Reels',
    icon: '📷',
    color: '#E1306C',
    specs: { resolution: '1080×1920', aspect: '9:16', format: 'MP4', maxSize: '4GB', maxDuration: '90s' },
    recommendations: ['Hook viewers in first 1.5 seconds', 'Use trending audio', 'Add captions (85% watch without sound)', 'Include 3-5 relevant hashtags'],
  },
  {
    id: 'instagram-feed',
    name: 'Instagram Feed',
    icon: '📷',
    color: '#C13584',
    specs: { resolution: '1080×1080', aspect: '1:1', format: 'MP4', maxSize: '4GB', maxDuration: '60s' },
    recommendations: ['Square format performs well in feed', 'First frame is the thumbnail', 'Keep under 30s for max completion', 'Write compelling caption'],
  },
  {
    id: 'twitter',
    name: 'Twitter/X',
    icon: '𝕏',
    color: '#1DA1F2',
    specs: { resolution: '1920×1080', aspect: '16:9', format: 'MP4', maxSize: '512MB', maxDuration: '2m20s' },
    recommendations: ['Keep under 45 seconds', 'Add burned-in captions', 'Start with attention-grabbing visual', 'Use relevant hashtags (2-3 max)'],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: 'in',
    color: '#0077B5',
    specs: { resolution: '1920×1080', aspect: '16:9', format: 'MP4', maxSize: '5GB', maxDuration: '10m' },
    recommendations: ['Professional tone', 'Add SRT subtitles file', 'Include clear CTA', 'Optimal length: 1-2 minutes'],
  },
];

const outputFormats = [
  { id: 'mp4', label: 'MP4 (H.264)', desc: 'Best compatibility', recommended: true },
  { id: 'webm', label: 'WebM (VP9)', desc: 'Smaller file size' },
  { id: 'mov', label: 'MOV (ProRes)', desc: 'Highest quality' },
];

const qualityOptions = [
  { id: '4k', label: '4K', desc: '3840×2160' },
  { id: '1080p', label: '1080p', desc: '1920×1080', recommended: true },
  { id: '720p', label: '720p', desc: '1280×720' },
  { id: '480p', label: '480p', desc: '854×480' },
];

function PlatformExport() {
  const [selectedPlatform, setSelectedPlatform] = useState('youtube');
  const [selectedFormat, setSelectedFormat] = useState('mp4');
  const [selectedQuality, setSelectedQuality] = useState('1080p');
  const [includeSubtitles, setIncludeSubtitles] = useState(true);
  const [includeWatermark, setIncludeWatermark] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [thumbnailGenerated, setThumbnailGenerated] = useState(false);

  const platform = platforms.find(p => p.id === selectedPlatform);

  const handleExport = () => {
    setIsExporting(true);
    setExportProgress(0);
    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 500);
  };

  const handleGenerateThumbnail = () => {
    setThumbnailGenerated(false);
    setTimeout(() => setThumbnailGenerated(true), 2000);
  };

  return (
    <div className="platform-export">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header__title">
          <Share2 size={28} style={{ display: 'inline', marginRight: '12px', verticalAlign: 'middle' }} />
          Platform Export
        </div>
        <p className="page-header__description">
          Auto-resize and optimize your video for any platform. AI handles format conversion, aspect ratio, and platform-specific recommendations.
        </p>
      </div>

      <div className="platform-export__layout">
        {/* Platform Selection */}
        <div className="platform-export__platforms">
          <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-4)' }}>
            Select Platform
          </h3>
          {platforms.map((p) => (
            <button
              key={p.id}
              className={`platform-export__platform-btn ${selectedPlatform === p.id ? 'platform-export__platform-btn--active' : ''}`}
              onClick={() => setSelectedPlatform(p.id)}
              id={`platform-select-${p.id}`}
            >
              <span className="platform-export__platform-icon" style={{ color: p.color }}>{p.icon}</span>
              <span className="platform-export__platform-name">{p.name}</span>
              <span className="platform-export__platform-aspect">{p.specs.aspect}</span>
            </button>
          ))}
        </div>

        {/* Main Export Configuration */}
        <div className="platform-export__config">
          {/* Preview */}
          <div className="glass-card glass-card--static platform-export__preview-card">
            <div className="platform-export__preview-header">
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--font-bold)' }}>
                <span style={{ color: platform.color }}>{platform.icon}</span> {platform.name} Preview
              </h3>
              <span className="badge badge--primary">{platform.specs.aspect}</span>
            </div>
            <div className="platform-export__preview-frame" data-aspect={platform.specs.aspect.replace(':', '-')}>
              <div className="platform-export__preview-content">
                <Film size={32} color="var(--text-disabled)" />
                <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-xs)', marginTop: 'var(--space-2)' }}>
                  {platform.specs.resolution}
                </span>
              </div>
            </div>
          </div>

          {/* Specs */}
          <div className="glass-card glass-card--static platform-export__specs">
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-4)' }}>
              Platform Specifications
            </h3>
            <div className="platform-export__specs-grid">
              <div className="platform-export__spec">
                <Monitor size={14} color="var(--text-tertiary)" />
                <span className="platform-export__spec-label">Resolution</span>
                <span className="platform-export__spec-value">{platform.specs.resolution}</span>
              </div>
              <div className="platform-export__spec">
                <Crop size={14} color="var(--text-tertiary)" />
                <span className="platform-export__spec-label">Aspect Ratio</span>
                <span className="platform-export__spec-value">{platform.specs.aspect}</span>
              </div>
              <div className="platform-export__spec">
                <FileVideo size={14} color="var(--text-tertiary)" />
                <span className="platform-export__spec-label">Format</span>
                <span className="platform-export__spec-value">{platform.specs.format}</span>
              </div>
              <div className="platform-export__spec">
                <Clock size={14} color="var(--text-tertiary)" />
                <span className="platform-export__spec-label">Max Duration</span>
                <span className="platform-export__spec-value">{platform.specs.maxDuration}</span>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="glass-card glass-card--static" style={{ padding: 'var(--space-6)' }}>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-4)' }}>
              Export Options
            </h3>

            {/* Format */}
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <label className="label">Output Format</label>
              <div className="platform-export__format-options">
                {outputFormats.map((f) => (
                  <button
                    key={f.id}
                    className={`platform-export__format-btn ${selectedFormat === f.id ? 'platform-export__format-btn--active' : ''}`}
                    onClick={() => setSelectedFormat(f.id)}
                  >
                    <span style={{ fontWeight: 'var(--font-semibold)', fontSize: 'var(--text-sm)' }}>{f.label}</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>{f.desc}</span>
                    {f.recommended && <span className="badge badge--success" style={{ fontSize: '9px' }}>Recommended</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality */}
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <label className="label">Quality</label>
              <div className="platform-export__quality-options">
                {qualityOptions.map((q) => (
                  <button
                    key={q.id}
                    className={`platform-export__quality-btn ${selectedQuality === q.id ? 'platform-export__quality-btn--active' : ''}`}
                    onClick={() => setSelectedQuality(q.id)}
                  >
                    <span style={{ fontWeight: 'var(--font-bold)' }}>{q.label}</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>{q.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="platform-export__toggles">
              <div className="platform-export__toggle-row">
                <span>Include Subtitles (SRT)</span>
                <button
                  className={`video-editor__toggle ${includeSubtitles ? 'video-editor__toggle--on' : ''}`}
                  onClick={() => setIncludeSubtitles(!includeSubtitles)}
                >
                  <div className="video-editor__toggle-knob" />
                </button>
              </div>
              <div className="platform-export__toggle-row">
                <span>Include Watermark</span>
                <button
                  className={`video-editor__toggle ${includeWatermark ? 'video-editor__toggle--on' : ''}`}
                  onClick={() => setIncludeWatermark(!includeWatermark)}
                >
                  <div className="video-editor__toggle-knob" />
                </button>
              </div>
            </div>

            <div className="divider" />

            {/* Thumbnail Generator */}
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-3)' }}>
                <Image size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                Thumbnail Generator
              </h4>
              <div className="platform-export__thumbnail-preview">
                {thumbnailGenerated ? (
                  <div className="platform-export__thumbnail-result animate-scale-in">
                    <div style={{
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(135deg, rgba(108,92,231,0.3) 0%, rgba(0,210,255,0.2) 50%, rgba(255,107,107,0.2) 100%)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <CheckCircle size={24} color="var(--color-success)" />
                    </div>
                  </div>
                ) : (
                  <div style={{ color: 'var(--text-disabled)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <Image size={24} />
                    <span style={{ fontSize: 'var(--text-xs)' }}>No thumbnail</span>
                  </div>
                )}
              </div>
              <button
                className="btn btn--secondary btn--sm"
                onClick={handleGenerateThumbnail}
                style={{ width: '100%' }}
                id="generate-thumbnail-btn"
              >
                <Sparkles size={14} /> AI Generate Thumbnail
              </button>
            </div>

            <div className="divider" />

            {/* Export Button */}
            {isExporting ? (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>Exporting...</span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-primary-light)' }}>{Math.min(100, Math.round(exportProgress))}%</span>
                </div>
                <div className="progress">
                  <div className="progress__bar" style={{ width: `${Math.min(100, exportProgress)}%` }} />
                </div>
              </div>
            ) : exportProgress >= 100 ? (
              <div style={{ textAlign: 'center' }}>
                <CheckCircle size={32} color="var(--color-success)" style={{ marginBottom: 'var(--space-2)' }} />
                <p style={{ fontWeight: 'var(--font-semibold)', marginBottom: 'var(--space-3)' }}>Export Complete!</p>
                <button className="btn btn--primary btn--lg" style={{ width: '100%' }} id="download-export-btn">
                  <Download size={18} /> Download Video
                </button>
              </div>
            ) : (
              <button
                className="btn btn--primary btn--lg"
                onClick={handleExport}
                style={{ width: '100%' }}
                id="export-video-btn"
              >
                <Zap size={18} /> Export for {platform.name}
              </button>
            )}
          </div>

          {/* Recommendations */}
          <div className="glass-card glass-card--static platform-export__recommendations">
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Sparkles size={16} color="var(--color-secondary)" />
              AI Recommendations for {platform.name}
            </h3>
            <ul className="platform-export__rec-list">
              {platform.recommendations.map((rec, i) => (
                <li key={i} className="platform-export__rec-item">
                  <CheckCircle size={14} color="var(--color-success)" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlatformExport;
