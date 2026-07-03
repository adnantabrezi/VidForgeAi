import React, { useState, useCallback } from 'react';
import {
  FileText,
  Sparkles,
  Play,
  Copy,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  Clock,
  Film,
  BookOpen,
  Megaphone,
  Lightbulb,
  Layers,
  Wand2,
  Check,
  ArrowRight,
  Image,
  Mic,
  Music,
  Type,
  Send,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './ScriptGenerator.css';

const contentTypes = [
  { id: 'story', label: 'Story / Narrative', icon: BookOpen, description: 'Engaging story-driven content with narrative arcs' },
  { id: 'educational', label: 'Educational', icon: Lightbulb, description: 'Structured lessons, explainers, how-to guides' },
  { id: 'marketing', label: 'Marketing', icon: Megaphone, description: 'Product demos, ads, promotional content' },
  { id: 'social', label: 'Social Media', icon: Play, description: 'Short-form viral content for TikTok, Reels, Shorts' },
];

const durationOptions = [
  { value: '15', label: '15s', desc: 'TikTok/Reel' },
  { value: '30', label: '30s', desc: 'Short Ad' },
  { value: '60', label: '1 min', desc: 'YouTube Short' },
  { value: '180', label: '3 min', desc: 'Standard' },
  { value: '300', label: '5 min', desc: 'Explainer' },
  { value: '600', label: '10 min', desc: 'Long-form' },
];

const toneOptions = [
  'Professional', 'Casual', 'Humorous', 'Inspiring', 'Dramatic', 'Informative', 'Conversational', 'Energetic'
];

// Demo generated script
const demoScript = {
  title: "The Future of AI: A 3-Minute Explainer",
  totalDuration: "3:00",
  scenes: [
    {
      id: 1,
      name: "Hook",
      duration: "0:10",
      narration: "What if I told you that artificial intelligence has already changed your life today — and you didn't even notice?",
      visualDescription: "Dynamic zoom into a digital neural network visualization. Particles flowing through interconnected nodes. Dark background with electric blue and purple glow.",
      transition: "Fade In",
      music: "Ambient electronic, building tension",
    },
    {
      id: 2,
      name: "The Problem",
      duration: "0:25",
      narration: "Every day, we're drowning in information. Creating content takes hours. Editing videos takes days. And keeping up with every platform? Nearly impossible.",
      visualDescription: "Split screen showing: person overwhelmed at desk with multiple screens, time-lapse of video editing timeline, social media feeds scrolling rapidly.",
      transition: "Smooth Slide Left",
      music: "Subtle tension build",
    },
    {
      id: 3,
      name: "The Solution",
      duration: "0:30",
      narration: "But AI is changing everything. Smart algorithms can now write scripts, find the perfect footage, add voiceovers, and edit videos automatically — turning hours of work into minutes.",
      visualDescription: "Sleek UI interface showing AI generating content. Futuristic holographic displays. Robot hands typing on keyboard transitioning to polished video output.",
      transition: "Zoom Transition",
      music: "Uplifting electronic beat drops",
    },
    {
      id: 4,
      name: "Key Features",
      duration: "0:45",
      narration: "Imagine generating a complete video script with one prompt. AI finds matching stock footage automatically. Natural-sounding voiceovers are created in seconds. And intelligent auto-editing handles pacing, transitions, and even subtitles.",
      visualDescription: "Animated feature showcase: Script text appearing on screen, footage thumbnails auto-matching, waveform visualization of AI voice, timeline with auto-placed transitions and subtitle track.",
      transition: "Cross Dissolve",
      music: "Feature showcase beat, confident tone",
    },
    {
      id: 5,
      name: "Social Proof",
      duration: "0:25",
      narration: "Content creators worldwide are saving an average of 47 hours per month. That's almost two full days back in their lives, every single week.",
      visualDescription: "Animated statistics rising. World map with glowing dots representing users. Testimonial cards sliding in with creator photos and quotes.",
      transition: "Slide Up",
      music: "Inspiring orchestral swell",
    },
    {
      id: 6,
      name: "Call to Action",
      duration: "0:20",
      narration: "The future of content creation is here. Start creating stunning videos in minutes, not hours. Try VidForge AI today — and see what's possible.",
      visualDescription: "Product logo reveal with particle effects. CTA button animation. Website URL appearing with subtle glow. End screen with social media handles.",
      transition: "Fade to Brand Colors",
      music: "Final crescendo, resolving to calm",
    },
  ],
};

function ScriptGenerator() {
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState('educational');
  const [duration, setDuration] = useState('180');
  const [tone, setTone] = useState('Professional');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [script, setScript] = useState(null);
  const [expandedScene, setExpandedScene] = useState(null);
  const [activeVariation, setActiveVariation] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleGenerate = useCallback(async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);

    try {
      const result = await api.generateScript({
        topic,
        contentType,
        duration: parseInt(duration),
        tone,
        additionalNotes,
      });
      setScript(result.script || demoScript);
    } catch (error) {
      // Fallback to demo script for offline/demo mode
      console.log('Using demo script (API unavailable):', error.message);
      setScript(demoScript);
    } finally {
      setIsGenerating(false);
    }
  }, [topic, contentType, duration, tone, additionalNotes]);

  const handleCopyScript = useCallback(() => {
    if (!script) return;
    const text = script.scenes
      .map((s) => `[Scene ${s.id}: ${s.name}]\nDuration: ${s.duration}\nNarration: ${s.narration}\nVisual: ${s.visualDescription}\n`)
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [script]);

  return (
    <div className="script-gen">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header__title">
          <FileText size={28} style={{ display: 'inline', marginRight: '12px', verticalAlign: 'middle' }} />
          Script Generator
        </div>
        <p className="page-header__description">
          Create AI-powered video scripts with scene breakdowns, visual cues, and narration — ready for video production.
        </p>
      </div>

      <div className="script-gen__layout">
        {/* Left Panel - Input Form */}
        <div className="script-gen__input-panel">
          <div className="glass-card glass-card--static script-gen__form">
            <h3 className="script-gen__form-title">
              <Sparkles size={18} color="var(--color-secondary)" />
              Configure Your Script
            </h3>

            {/* Topic */}
            <div className="script-gen__field">
              <label className="label" htmlFor="script-topic">Video Topic / Prompt</label>
              <textarea
                id="script-topic"
                className="textarea"
                placeholder="E.g., 'Explain how artificial intelligence is transforming video content creation...'"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                rows={3}
              />
            </div>

            {/* Content Type */}
            <div className="script-gen__field">
              <label className="label">Content Type</label>
              <div className="script-gen__content-types">
                {contentTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      className={`script-gen__type-btn ${contentType === type.id ? 'script-gen__type-btn--active' : ''}`}
                      onClick={() => setContentType(type.id)}
                      id={`content-type-${type.id}`}
                    >
                      <Icon size={18} />
                      <span>{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Duration */}
            <div className="script-gen__field">
              <label className="label">Target Duration</label>
              <div className="script-gen__duration-options">
                {durationOptions.map((opt) => (
                  <button
                    key={opt.value}
                    className={`script-gen__duration-btn ${duration === opt.value ? 'script-gen__duration-btn--active' : ''}`}
                    onClick={() => setDuration(opt.value)}
                    id={`duration-${opt.value}`}
                  >
                    <span className="script-gen__duration-label">{opt.label}</span>
                    <span className="script-gen__duration-desc">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tone */}
            <div className="script-gen__field">
              <label className="label" htmlFor="script-tone">Tone & Style</label>
              <select
                id="script-tone"
                className="select"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
              >
                {toneOptions.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Additional Notes */}
            <div className="script-gen__field">
              <label className="label" htmlFor="script-notes">Additional Notes (optional)</label>
              <textarea
                id="script-notes"
                className="textarea"
                placeholder="Any specific requirements, keywords, target audience, or brand guidelines..."
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                rows={2}
                style={{ minHeight: '80px' }}
              />
            </div>

            {/* Generate Button */}
            <button
              className="btn btn--primary btn--lg script-gen__generate-btn"
              onClick={handleGenerate}
              disabled={!topic.trim() || isGenerating}
              id="generate-script-btn"
            >
              {isGenerating ? (
                <>
                  <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }} />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 size={20} />
                  Generate Script
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Panel - Script Preview */}
        <div className="script-gen__preview-panel">
          {!script && !isGenerating ? (
            <div className="script-gen__empty-state glass-card glass-card--static">
              <div className="empty-state">
                <div className="empty-state__icon animate-float">
                  <FileText size={36} />
                </div>
                <h3 className="empty-state__title">Your Script Awaits</h3>
                <p className="empty-state__description">
                  Enter a topic and click "Generate Script" to create an AI-powered video script with scene breakdowns.
                </p>
              </div>
            </div>
          ) : isGenerating ? (
            <div className="script-gen__loading glass-card glass-card--static">
              <div className="script-gen__loading-content">
                <div className="script-gen__loading-icon">
                  <Sparkles size={32} className="animate-pulse" />
                </div>
                <h3>AI is crafting your script...</h3>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
                  Generating scenes, narration, and visual cues
                </p>
                <div className="loading-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          ) : (
            <div className="script-gen__result animate-fade-in-up">
              {/* Script Header */}
              <div className="glass-card glass-card--static script-gen__result-header">
                <div className="script-gen__result-info">
                  <h2 className="script-gen__result-title">{script.title}</h2>
                  <div className="script-gen__result-meta">
                    <span className="badge badge--primary">
                      <Clock size={10} /> {script.totalDuration}
                    </span>
                    <span className="badge badge--secondary">
                      {script.scenes.length} Scenes
                    </span>
                    <span className="badge badge--success">
                      {contentTypes.find(t => t.id === contentType)?.label}
                    </span>
                  </div>
                </div>
                <div className="script-gen__result-actions">
                  <button
                    className="btn btn--ghost btn--sm"
                    onClick={handleCopyScript}
                    id="copy-script-btn"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button
                    className="btn btn--ghost btn--sm"
                    onClick={handleGenerate}
                    id="regenerate-btn"
                  >
                    <RefreshCw size={16} />
                    Regenerate
                  </button>
                  <button 
                    className="btn btn--primary btn--sm" 
                    id="use-script-btn"
                    onClick={() => navigate('/editor', { state: { script } })}
                  >
                    <ArrowRight size={16} />
                    Create Video
                  </button>
                </div>
              </div>

              {/* Scenes List */}
              <div className="script-gen__scenes">
                {script.scenes.map((scene, index) => (
                  <div
                    key={scene.id}
                    className={`glass-card glass-card--static script-gen__scene ${
                      expandedScene === scene.id ? 'script-gen__scene--expanded' : ''
                    }`}
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <div
                      className="script-gen__scene-header"
                      onClick={() => setExpandedScene(expandedScene === scene.id ? null : scene.id)}
                    >
                      <div className="script-gen__scene-left">
                        <span className="script-gen__scene-number">{scene.id}</span>
                        <div>
                          <h4 className="script-gen__scene-name">{scene.name}</h4>
                          <span className="script-gen__scene-duration">
                            <Clock size={12} /> {scene.duration}
                          </span>
                        </div>
                      </div>
                      <div className="script-gen__scene-right">
                        <span className="script-gen__scene-transition badge badge--primary" style={{ fontSize: '10px' }}>
                          {scene.transition}
                        </span>
                        {expandedScene === scene.id ? (
                          <ChevronDown size={18} />
                        ) : (
                          <ChevronRight size={18} />
                        )}
                      </div>
                    </div>

                    {expandedScene === scene.id && (
                      <div className="script-gen__scene-body animate-fade-in">
                        <div className="script-gen__scene-section">
                          <div className="script-gen__scene-section-header">
                            <Mic size={14} color="var(--color-secondary)" />
                            <span>Narration</span>
                          </div>
                          <p className="script-gen__scene-narration">{scene.narration}</p>
                        </div>

                        <div className="script-gen__scene-section">
                          <div className="script-gen__scene-section-header">
                            <Image size={14} color="var(--color-primary-light)" />
                            <span>Visual Description</span>
                          </div>
                          <p className="script-gen__scene-visual">{scene.visualDescription}</p>
                        </div>

                        <div className="script-gen__scene-section">
                          <div className="script-gen__scene-section-header">
                            <Music size={14} color="var(--color-accent)" />
                            <span>Music / Audio</span>
                          </div>
                          <p className="script-gen__scene-music">{scene.music}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ScriptGenerator;
