import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  Key,
  Palette,
  User,
  Globe,
  Bell,
  Shield,
  Zap,
  Save,
  Upload,
  Image,
  CheckCircle,
  Eye,
  EyeOff,
} from 'lucide-react';
import './Settings.css';

const templateOptions = [
  { id: 'corporate', name: 'Corporate', desc: 'Clean, professional look for business content' },
  { id: 'social', name: 'Social Media', desc: 'Vibrant, attention-grabbing for social platforms' },
  { id: 'educational', name: 'Educational', desc: 'Clear, structured layout for learning content' },
  { id: 'cinematic', name: 'Cinematic', desc: 'Film-grade aesthetics with dramatic visuals' },
  { id: 'minimal', name: 'Minimal', desc: 'Clean and simple with focus on content' },
  { id: 'bold', name: 'Bold & Dynamic', desc: 'High energy with bold typography and effects' },
];

function Settings() {
  const [activeSection, setActiveSection] = useState('api');
  const [awsAccessKey, setAwsAccessKey] = useState('');
  const [awsSecretKey, setAwsSecretKey] = useState('');
  const [pexelsKey, setPexelsKey] = useState('');
  const [showAwsSecret, setShowAwsSecret] = useState(false);
  const [showPexelsKey, setShowPexelsKey] = useState(false);
  const [brandColor, setBrandColor] = useState('#6C5CE7');
  const [selectedTemplate, setSelectedTemplate] = useState('corporate');
  const [saved, setSaved] = useState(false);

  const sections = [
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'brand', label: 'Brand Settings', icon: Palette },
    { id: 'templates', label: 'Templates', icon: Globe },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'account', label: 'Account', icon: User },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="settings">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header__title">
          <SettingsIcon size={28} style={{ display: 'inline', marginRight: '12px', verticalAlign: 'middle' }} />
          Settings
        </div>
        <p className="page-header__description">
          Configure API keys, brand settings, templates, and preferences.
        </p>
      </div>

      <div className="settings__layout">
        {/* Settings Nav */}
        <div className="settings__nav">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                className={`settings__nav-btn ${activeSection === section.id ? 'settings__nav-btn--active' : ''}`}
                onClick={() => setActiveSection(section.id)}
                id={`settings-nav-${section.id}`}
              >
                <Icon size={18} />
                <span>{section.label}</span>
              </button>
            );
          })}
        </div>

        {/* Settings Content */}
        <div className="settings__content">
          {/* API Keys */}
          {activeSection === 'api' && (
            <div className="animate-fade-in">
              <div className="glass-card glass-card--static settings__section">
                <h3 className="settings__section-title">
                  <Key size={20} color="var(--color-primary-light)" />
                  API Configuration
                </h3>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-6)' }}>
                  Enter your API keys to enable AI features. Keys are stored securely and never shared.
                </p>

                <div className="settings__field">
                  <label className="label" htmlFor="aws-access-key">
                    <Zap size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                    AWS Access Key ID
                  </label>
                  <div className="settings__key-input">
                    <input
                      id="aws-access-key"
                      type="text"
                      className="input"
                      placeholder="AKIA..."
                      value={awsAccessKey}
                      onChange={(e) => setAwsAccessKey(e.target.value)}
                    />
                  </div>
                </div>

                <div className="settings__field">
                  <label className="label" htmlFor="aws-secret-key">
                    <Key size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                    AWS Secret Access Key
                  </label>
                  <div className="settings__key-input">
                    <input
                      id="aws-secret-key"
                      type={showAwsSecret ? 'text' : 'password'}
                      className="input"
                      placeholder="Your secret key..."
                      value={awsSecretKey}
                      onChange={(e) => setAwsSecretKey(e.target.value)}
                    />
                    <button
                      className="btn btn--ghost btn--icon"
                      onClick={() => setShowAwsSecret(!showAwsSecret)}
                    >
                      {showAwsSecret ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                    Required for AWS Bedrock Claude AI generation.
                  </span>
                </div>

                <div className="settings__field">
                  <label className="label" htmlFor="pexels-key">
                    <Image size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                    Pexels API Key
                  </label>
                  <div className="settings__key-input">
                    <input
                      id="pexels-key"
                      type={showPexelsKey ? 'text' : 'password'}
                      className="input"
                      placeholder="Enter Pexels API key..."
                      value={pexelsKey}
                      onChange={(e) => setPexelsKey(e.target.value)}
                    />
                    <button
                      className="btn btn--ghost btn--icon"
                      onClick={() => setShowPexelsKey(!showPexelsKey)}
                    >
                      {showPexelsKey ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                    Required for stock footage search. Free at pexels.com/api
                  </span>
                </div>

                <button className="btn btn--primary" onClick={handleSave} id="save-api-keys">
                  {saved ? (
                    <>
                      <CheckCircle size={16} /> Saved!
                    </>
                  ) : (
                    <>
                      <Save size={16} /> Save API Keys
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Brand Settings */}
          {activeSection === 'brand' && (
            <div className="animate-fade-in">
              <div className="glass-card glass-card--static settings__section">
                <h3 className="settings__section-title">
                  <Palette size={20} color="var(--color-secondary)" />
                  Brand Settings
                </h3>

                <div className="settings__field">
                  <label className="label">Brand Name</label>
                  <input type="text" className="input" placeholder="Your brand name" defaultValue="VidForge AI" />
                </div>

                <div className="settings__field">
                  <label className="label">Brand Color</label>
                  <div className="settings__color-picker">
                    <input
                      type="color"
                      value={brandColor}
                      onChange={(e) => setBrandColor(e.target.value)}
                      className="settings__color-input"
                    />
                    <input
                      type="text"
                      className="input"
                      value={brandColor}
                      onChange={(e) => setBrandColor(e.target.value)}
                      style={{ flex: 1, fontFamily: 'var(--font-mono)' }}
                    />
                  </div>
                </div>

                <div className="settings__field">
                  <label className="label">Brand Logo</label>
                  <div className="settings__upload-area">
                    <Upload size={24} color="var(--text-tertiary)" />
                    <span>Drag & drop or click to upload</span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-disabled)' }}>PNG, SVG, JPG (max 2MB)</span>
                  </div>
                </div>

                <div className="settings__field">
                  <label className="label">Default Font</label>
                  <select className="select" defaultValue="inter">
                    <option value="inter">Inter</option>
                    <option value="roboto">Roboto</option>
                    <option value="montserrat">Montserrat</option>
                    <option value="poppins">Poppins</option>
                    <option value="playfair">Playfair Display</option>
                  </select>
                </div>

                <div className="settings__field">
                  <label className="label">Default Intro/Outro</label>
                  <select className="select" defaultValue="fade-brand">
                    <option value="none">None</option>
                    <option value="fade-brand">Fade with Brand Logo</option>
                    <option value="slide-brand">Slide with Brand Colors</option>
                    <option value="particles">Particle Reveal</option>
                    <option value="glitch">Glitch Effect</option>
                  </select>
                </div>

                <button className="btn btn--primary" onClick={handleSave}>
                  <Save size={16} /> Save Brand Settings
                </button>
              </div>
            </div>
          )}

          {/* Templates */}
          {activeSection === 'templates' && (
            <div className="animate-fade-in">
              <div className="glass-card glass-card--static settings__section">
                <h3 className="settings__section-title">
                  <Globe size={20} color="var(--color-accent)" />
                  Video Templates
                </h3>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-6)' }}>
                  Choose a default template for new video projects.
                </p>
                <div className="settings__templates-grid">
                  {templateOptions.map((template) => (
                    <button
                      key={template.id}
                      className={`settings__template-card ${selectedTemplate === template.id ? 'settings__template-card--active' : ''}`}
                      onClick={() => setSelectedTemplate(template.id)}
                      id={`template-${template.id}`}
                    >
                      <div className="settings__template-preview">
                        <div className="settings__template-icon">
                          <Globe size={20} />
                        </div>
                      </div>
                      <h4 className="settings__template-name">{template.name}</h4>
                      <p className="settings__template-desc">{template.desc}</p>
                      {selectedTemplate === template.id && (
                        <div className="settings__template-check">
                          <CheckCircle size={16} color="var(--color-success)" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeSection === 'notifications' && (
            <div className="animate-fade-in">
              <div className="glass-card glass-card--static settings__section">
                <h3 className="settings__section-title">
                  <Bell size={20} color="var(--color-warning)" />
                  Notification Preferences
                </h3>
                {[
                  { label: 'Video export complete', default: true },
                  { label: 'Script generation done', default: true },
                  { label: 'AI editing finished', default: true },
                  { label: 'New platform recommendations', default: false },
                  { label: 'Weekly analytics summary', default: true },
                ].map((pref, i) => (
                  <div key={i} className="settings__pref-row">
                    <span>{pref.label}</span>
                    <button className={`video-editor__toggle ${pref.default ? 'video-editor__toggle--on' : ''}`}>
                      <div className="video-editor__toggle-knob" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Account */}
          {activeSection === 'account' && (
            <div className="animate-fade-in">
              <div className="glass-card glass-card--static settings__section">
                <h3 className="settings__section-title">
                  <User size={20} color="var(--color-primary-light)" />
                  Account Settings
                </h3>
                <div className="settings__field">
                  <label className="label">Display Name</label>
                  <input type="text" className="input" defaultValue="Creator" />
                </div>
                <div className="settings__field">
                  <label className="label">Email</label>
                  <input type="email" className="input" defaultValue="creator@example.com" />
                </div>
                <div className="settings__field">
                  <label className="label">Default Output Directory</label>
                  <input type="text" className="input" defaultValue="~/Videos/VidForge" />
                </div>
                <button className="btn btn--primary" onClick={handleSave}>
                  <Save size={16} /> Save Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Settings;
