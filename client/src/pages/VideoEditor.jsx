import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import {
  Film,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize,
  Scissors,
  Type,
  Image,
  Music,
  Wand2,
  Palette,
  Subtitles,
  LayoutGrid,
  Layers,
  Clock,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  MoveVertical,
  Zap,
  Settings,
  Download,
  Eye,
  Droplets,
  Stamp,
  SlidersHorizontal,
  Sparkles,
  Bot,
  Puzzle,
  Monitor,
  Smartphone,
  Square,
  Search,
  Mic,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  FolderOpen
} from 'lucide-react';
import './VideoEditor.css';

const demoScenes = [
  { id: 1, name: 'Intro Hook', duration: 5, color: 'var(--color-primary)' },
  { id: 2, name: 'Problem Statement', duration: 8, color: 'var(--color-secondary)' },
  { id: 3, name: 'Solution Reveal', duration: 10, color: 'var(--color-accent)' },
  { id: 4, name: 'Feature Showcase', duration: 15, color: 'var(--color-success)' },
  { id: 5, name: 'Testimonials', duration: 8, color: 'var(--color-warning)' },
  { id: 6, name: 'Call to Action', duration: 6, color: 'var(--color-info)' },
];

const audioTracks = [
  { id: 'narration', name: 'Narration', type: 'voice', color: 'var(--color-secondary)' },
  { id: 'music', name: 'Background Music', type: 'music', color: 'var(--color-accent)' },
  { id: 'sfx', name: 'Sound Effects', type: 'sfx', color: 'var(--color-warning)' },
];

const colorGrades = [
  { id: 'none', name: 'Original', preview: 'linear-gradient(135deg, #333 0%, #666 100%)' },
  { id: 'cinematic', name: 'Cinematic', preview: 'linear-gradient(135deg, #1a1a2e 0%, #e94560 100%)' },
  { id: 'vintage', name: 'Vintage', preview: 'linear-gradient(135deg, #8b7355 0%, #d4a574 100%)' },
  { id: 'cool', name: 'Cool Tone', preview: 'linear-gradient(135deg, #1e3a5f 0%, #4fc3f7 100%)' },
  { id: 'warm', name: 'Warm Tone', preview: 'linear-gradient(135deg, #5d2906 0%, #ff9800 100%)' },
  { id: 'bw', name: 'Black & White', preview: 'linear-gradient(135deg, #222 0%, #999 100%)' },
  { id: 'neon', name: 'Neon', preview: 'linear-gradient(135deg, #0f0c29 0%, #e91e63 50%, #00bcd4 100%)' },
  { id: 'sunset', name: 'Sunset', preview: 'linear-gradient(135deg, #ff6b6b 0%, #ffd93d 50%, #6c5ce7 100%)' },
];

const transitions = [
  'None', 'Fade', 'Cross Dissolve', 'Slide Left', 'Slide Right',
  'Slide Up', 'Zoom In', 'Zoom Out', 'Wipe', 'Blur',
];

const toolPanels = [
  { id: 'scenes', icon: LayoutGrid, label: 'Scenes' },
  { id: 'ai', icon: Bot, label: 'AI' },
  { id: 'plugins', icon: Puzzle, label: 'Plugins' },
  { id: 'source', icon: FolderOpen, label: 'Source Box' },
  { id: 'text', icon: Type, label: 'Text' },
  { id: 'media', icon: Image, label: 'Media' },
  { id: 'audio', icon: Music, label: 'Audio' },
  { id: 'effects', icon: Wand2, label: 'Effects' },
  { id: 'color', icon: Palette, label: 'Color' },
  { id: 'subtitles', icon: Subtitles, label: 'Subtitles' },
  { id: 'watermark', icon: Stamp, label: 'Watermark' },
];

const aiPlugins = [
  { id: 'auto-cut', name: 'Smart Auto-Cut', type: 'Editing', description: 'Removes dead air and trims scenes to narration pace.', setting: 'Pacing' },
  { id: 'broll', name: 'Context B-Roll', type: 'Media', description: 'Finds matching stock clips and inserts visual cutaways.', setting: 'Visual match' },
  { id: 'beat-sync', name: 'Beat Sync', type: 'Audio', description: 'Aligns transitions and scene cuts to music beats.', setting: 'Rhythm' },
  { id: 'captions', name: 'Caption Styler', type: 'Subtitles', description: 'Generates readable captions with keyword emphasis.', setting: 'Accessible' },
  { id: 'brand-kit', name: 'Brand Guard', type: 'Branding', description: 'Applies brand colors, watermark placement, and safe margins.', setting: 'Consistent' },
  { id: 'reframe', name: 'Platform Reframe', type: 'Export', description: 'Reframes compositions for YouTube, Shorts, Reels, and TikTok.', setting: 'Multi-format' },
];

const exportPresets = [
  { id: 'youtube', name: 'YouTube', aspect: '16:9', icon: Monitor, resolution: '1920 x 1080' },
  { id: 'tiktok', name: 'TikTok', aspect: '9:16', icon: Smartphone, resolution: '1080 x 1920' },
  { id: 'instagram-feed', name: 'Instagram Feed', aspect: '1:1', icon: Square, resolution: '1080 x 1080' },
];

const pluginActions = {
  'auto-cut': 'Scene durations tightened and silence gaps removed.',
  broll: 'B-roll search queued for every scene.',
  'beat-sync': 'Transitions aligned to the selected music track.',
  captions: 'Captions generated with speaker-safe timing.',
  'brand-kit': 'Brand watermark, colors, and safe margins applied.',
  reframe: 'Platform safe-area reframing enabled.',
};

const parseSceneDuration = (duration) => {
  if (typeof duration === 'number') return Math.max(1, duration);
  if (typeof duration !== 'string') return 6;
  if (duration.includes(':')) {
    return duration.split(':').reduce((total, part) => total * 60 + Number.parseInt(part || '0', 10), 0) || 6;
  }
  return Number.parseInt(duration, 10) || 6;
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function VideoEditor() {
  const location = useLocation();
  const navigate = useNavigate();
  const script = location.state?.script;
  const previewVideoRef = useRef(null);
  
  // Use script scenes or fallback to demo
  const initialScenes = script ? script.scenes.map((s, i) => ({
    ...s,
    duration: parseSceneDuration(s.duration),
    color: ['var(--color-primary)', 'var(--color-secondary)', 'var(--color-accent)', 'var(--color-success)', 'var(--color-warning)', 'var(--color-info)'][i % 6],
    mediaUrl: null, // Will fetch
    mediaThumb: null,
  })) : demoScenes;

  const [scenes, setScenes] = useState(initialScenes);
  const [isFetchingMedia, setIsFetchingMedia] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  
  // Calculate total duration from scenes
  const calculatedDuration = scenes.reduce((acc, s) => acc + (s.duration || 0), 0);
  const [totalDuration, setTotalDuration] = useState(calculatedDuration || 52);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [activePanel, setActivePanel] = useState('scenes');
  const [selectedScene, setSelectedScene] = useState(null);
  const [selectedGrade, setSelectedGrade] = useState('none');
  const [selectedTransition, setSelectedTransition] = useState('Fade');
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(true);
  const [watermarkEnabled, setWatermarkEnabled] = useState(false);
  const [watermarkPosition, setWatermarkPosition] = useState('bottom-right');
  const [watermarkOpacity, setWatermarkOpacity] = useState(70);
  const [autoEditRunning, setAutoEditRunning] = useState(false);
  const [enabledPlugins, setEnabledPlugins] = useState(['auto-cut', 'broll', 'captions']);
  const [pluginLog, setPluginLog] = useState(['AI editor initialized with scene-aware timeline.']);
  const [selectedExport, setSelectedExport] = useState('youtube');
  const [textOverlay, setTextOverlay] = useState('');
  const [selectedMusic, setSelectedMusic] = useState('Ambient Electronic');
  const [voice, setVoice] = useState('alloy');
  const [mediaSearch, setMediaSearch] = useState('');
  const [mediaType, setMediaType] = useState('video');
  const [mediaResults, setMediaResults] = useState([]);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [localMedia, setLocalMedia] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [jobStatus, setJobStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState('Ready to edit');
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [draggedSceneId, setDraggedSceneId] = useState(null);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const selectedExportPreset = exportPresets.find((preset) => preset.id === selectedExport) || exportPresets[0];

  const timelineSegments = scenes.reduce((segments, scene) => {
    const start = segments.length ? segments[segments.length - 1].end : 0;
    const duration = Number(scene.duration) || 1;
    segments.push({ scene, start, end: start + duration, duration });
    return segments;
  }, []);

  const getSceneSegment = (sceneId) => timelineSegments.find((segment) => segment.scene.id === sceneId);

  const currentSegment = timelineSegments.find((segment) => currentTime >= segment.start && currentTime < segment.end) || timelineSegments[timelineSegments.length - 1];
  const currentScene = currentSegment?.scene || scenes[0];
  const activeScene = scenes.find((scene) => scene.id === selectedScene) || currentScene || scenes[0];
  const activeSegment = getSceneSegment(activeScene?.id) || currentSegment;
  const sceneLocalTime = activeSegment ? clamp(currentTime - activeSegment.start, 0, activeSegment.duration) : 0;

  useEffect(() => {
    const duration = scenes.reduce((acc, s) => acc + (Number(s.duration) || 0), 0) || 1;
    setTotalDuration(duration);
    setCurrentTime((time) => clamp(time, 0, duration));
  }, [scenes]);

  useEffect(() => {
    if (currentScene?.id && selectedScene !== currentScene.id) {
      setSelectedScene(currentScene.id);
    }
  }, [currentScene?.id, selectedScene]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    let lastTime = performance.now();
    let frameId;

    const tick = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setCurrentTime((time) => {
        if (time + dt >= totalDuration) {
          setIsPlaying(false);
          return totalDuration;
        }
        return time + dt;
      });
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, totalDuration]);

  useEffect(() => {
    const video = previewVideoRef.current;
    if (!video) return;
    video.muted = muted;

    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying, muted, currentScene?.mediaUrl]);

  useEffect(() => {
    const video = previewVideoRef.current;
    if (!video) return;
    
    if (!isPlaying) {
      if (Math.abs(video.currentTime - sceneLocalTime) > 0.1) {
        video.currentTime = sceneLocalTime;
      }
    } else {
      if (Math.abs(video.currentTime - sceneLocalTime) > 0.5) {
        video.currentTime = sceneLocalTime;
      }
    }
  }, [sceneLocalTime, isPlaying]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const tagName = event.target?.tagName?.toLowerCase();
      if (['input', 'textarea', 'select'].includes(tagName)) return;

      if (event.code === 'Space') {
        event.preventDefault();
        setIsPlaying((playing) => !playing);
      }
      if (event.key === 'Delete' || event.key === 'Backspace') {
        event.preventDefault();
        deleteSelectedScene();
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        seekTo(currentTime - (event.shiftKey ? 5 : 1));
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        seekTo(currentTime + (event.shiftKey ? 5 : 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentTime, selectedScene, scenes, totalDuration]);

  const addPluginLog = (message) => {
    setPluginLog((items) => [message, ...items].slice(0, 6));
    setStatusMessage(message);
  };

  const seekTo = (time) => {
    const nextTime = clamp(Number(time) || 0, 0, totalDuration);
    setCurrentTime(nextTime);
    const segment = timelineSegments.find((item) => nextTime >= item.start && nextTime < item.end) || timelineSegments[timelineSegments.length - 1];
    if (segment) setSelectedScene(segment.scene.id);
  };

  const selectScene = (sceneId, seek = true) => {
    setSelectedScene(sceneId);
    const segment = getSceneSegment(sceneId);
    if (seek && segment) setCurrentTime(segment.start);
  };

  const getSceneStartFromList = (sceneList, sceneId) => sceneList.reduce((start, scene) => {
    if (start.found) return start;
    if (scene.id === sceneId) return { found: true, value: start.value };
    return { found: false, value: start.value + (Number(scene.duration) || 0) };
  }, { found: false, value: 0 }).value;

  const moveScene = (sceneId, direction) => {
    const index = scenes.findIndex((scene) => scene.id === sceneId);
    const targetIndex = index + direction;
    if (index < 0 || targetIndex < 0 || targetIndex >= scenes.length) return;
    setScenes((current) => {
      const next = [...current];
      const [scene] = next.splice(index, 1);
      next.splice(targetIndex, 0, scene);
      setCurrentTime(getSceneStartFromList(next, sceneId));
      return next;
    });
    setSelectedScene(sceneId);
    addPluginLog('Scene reordered on the timeline.');
  };

  const reorderScene = (sourceId, targetId) => {
    if (!sourceId || sourceId === targetId) return;
    setScenes((current) => {
      const sourceIndex = current.findIndex((scene) => scene.id === sourceId);
      const targetIndex = current.findIndex((scene) => scene.id === targetId);
      if (sourceIndex < 0 || targetIndex < 0) return current;
      const next = [...current];
      const [scene] = next.splice(sourceIndex, 1);
      next.splice(targetIndex, 0, scene);
      setCurrentTime(getSceneStartFromList(next, sourceId));
      return next;
    });
    setDraggedSceneId(null);
    setSelectedScene(sourceId);
    addPluginLog('Clip moved to a new timeline position.');
  };

  const jumpToPreviousCut = () => {
    const previous = [...timelineSegments].reverse().find((segment) => segment.start < currentTime - 0.25);
    seekTo(previous ? previous.start : 0);
  };

  const jumpToNextCut = () => {
    const next = timelineSegments.find((segment) => segment.start > currentTime + 0.25);
    seekTo(next ? next.start : totalDuration);
  };

  const togglePlugin = (pluginId) => {
    setEnabledPlugins((current) => {
      const enabled = current.includes(pluginId);
      addPluginLog(`${aiPlugins.find((plugin) => plugin.id === pluginId)?.name} ${enabled ? 'disabled' : 'enabled'}.`);
      return enabled ? current.filter((id) => id !== pluginId) : [...current, pluginId];
    });
  };

  const runPlugin = (pluginId) => {
    if (!enabledPlugins.includes(pluginId)) {
      setEnabledPlugins((current) => [...current, pluginId]);
    }
    if (pluginId === 'auto-cut') {
      setScenes((current) => current.map((scene) => ({ ...scene, duration: Math.max(4, Math.round((scene.duration || 6) * 0.9)) })));
    }
    if (pluginId === 'captions') setSubtitlesEnabled(true);
    if (pluginId === 'brand-kit') setWatermarkEnabled(true);
    if (pluginId === 'reframe') setSelectedExport('tiktok');
    addPluginLog(pluginActions[pluginId] || 'Plugin action applied.');
  };

  const addScene = () => {
    const colors = ['var(--color-primary)', 'var(--color-secondary)', 'var(--color-accent)', 'var(--color-success)', 'var(--color-warning)', 'var(--color-info)'];
    const nextId = Math.max(...scenes.map((scene) => Number(scene.id) || 0), 0) + 1;
    const scene = {
      id: nextId,
      name: `Scene ${nextId}`,
      duration: 6,
      color: colors[nextId % colors.length],
      narration: 'New scene narration goes here.',
      visualDescription: 'Cinematic supporting visual',
    };
    setScenes((current) => [...current, scene]);
    setSelectedScene(scene.id);
    setCurrentTime(totalDuration);
    addPluginLog('New scene added to the timeline.');
  };

  const deleteSelectedScene = () => {
    const sceneId = selectedScene || currentScene?.id;
    const segment = getSceneSegment(sceneId);
    if (!sceneId || scenes.length <= 1) return;
    setScenes((current) => current.filter((scene) => scene.id !== sceneId));
    const nextTime = segment ? clamp(segment.start, 0, totalDuration - segment.duration) : 0;
    setCurrentTime(nextTime);
    setSelectedScene(null);
    addPluginLog('Selected scene removed.');
  };

  const splitSelectedScene = () => {
    const scene = activeScene;
    const segment = getSceneSegment(scene?.id);
    if (!scene || !segment || (scene.duration || 0) < 4) return;
    const nextId = Math.max(...scenes.map((item) => Number(item.id) || 0), 0) + 1;
    const splitPoint = clamp(Math.round(currentTime - segment.start), 1, segment.duration - 1);
    setScenes((current) => current.flatMap((item) => {
      if (item.id !== scene.id) return [item];
      return [
        { ...item, duration: splitPoint, name: `${item.name} A` },
        { ...item, id: nextId, duration: segment.duration - splitPoint, name: `${item.name} B` },
      ];
    }));
    setSelectedScene(nextId);
    setCurrentTime(segment.start + splitPoint);
    addPluginLog('Scene split at the playhead.');
  };

  const updateActiveScene = (updates) => {
    if (!activeScene) return;
    setScenes((current) => current.map((scene) => scene.id === activeScene.id ? { ...scene, ...updates } : scene));
  };

  const handleMediaSearch = async () => {
    if (!mediaSearch.trim()) return;
    setMediaLoading(true);
    try {
      const results = await api.searchMedia(mediaSearch.trim(), mediaType);
      const media = (results.videos || results.images || results.results || []).map((item) => ({ ...item, mediaType }));
      setMediaResults(media.slice(0, 8));
      addPluginLog(`Found ${media.length || 0} ${mediaType} matches for "${mediaSearch.trim()}".`);
    } catch (error) {
      setMediaResults([]);
      addPluginLog('Media search failed. Check stock media configuration.');
    } finally {
      setMediaLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const res = await api.uploadMedia(file);
      if (res && res.success) {
        addPluginLog(`Uploaded ${file.name} successfully.`);
        const data = await api.getLocalMedia();
        if (data && data.media) {
          setLocalMedia(data.media);
        }
        setMediaType('uploads');
      }
    } catch (err) {
      addPluginLog(`Upload failed: ${err.message}`);
    } finally {
      setIsUploading(false);
      e.target.value = null;
    }
  };

  const handleDeleteLocalMedia = async (e, filename) => {
    e.stopPropagation();
    try {
      const res = await api.deleteLocalMedia(filename);
      if (res && res.success) {
        setLocalMedia(prev => prev.filter(m => m.name !== filename));
        addPluginLog(`Deleted ${filename}`);
      }
    } catch (err) {
      addPluginLog(`Failed to delete ${filename}`);
    }
  };

  const applyMediaToScene = async (media) => {
    const type = media.mediaType || mediaType;
    const thumb = media.thumbnail || media.image || media.small || media.large || media.video_pictures?.[0]?.picture;
    const videoFile = media.files?.find((file) => file.quality === 'hd' && file.type === 'video/mp4') || media.files?.find((file) => file.type === 'video/mp4') || media.video_files?.find((file) => file.file_type === 'video/mp4');
    const remoteUrl = media.path || (type === 'video'
      ? videoFile?.link || media.files?.[0]?.link || media.video_files?.[0]?.link || null
      : media.original || media.large || media.url || null);

    if (!remoteUrl) {
      addPluginLog('No valid media URL found.');
      return;
    }

    if (remoteUrl.startsWith('/uploads/')) {
      updateActiveScene({
        mediaType: type,
        mediaThumb: thumb,
        mediaUrl: remoteUrl,
        mediaLocal: true,
        visualDescription: mediaSearch || activeScene?.visualDescription,
      });
      addPluginLog(`Applied local ${type} to scene.`);
      return;
    }

    addPluginLog(`Downloading ${type} to local storage...`);

    try {
      const result = await api.downloadMedia(remoteUrl, type, media.name || media.user || 'media');
      if (result.success && result.path) {
        updateActiveScene({
          mediaType: type,
          mediaThumb: thumb,
          mediaUrl: result.path,
          mediaLocal: true,
          visualDescription: mediaSearch || activeScene?.visualDescription,
        });
        addPluginLog(`${type} downloaded and assigned (${Math.round(result.size / 1024)}KB).`);
      } else {
        throw new Error('Download failed');
      }
    } catch (error) {
      console.error('Media download failed:', error);
      updateActiveScene({
        mediaType: type,
        mediaThumb: thumb,
        mediaUrl: remoteUrl,
        mediaLocal: false,
        visualDescription: mediaSearch || activeScene?.visualDescription,
      });
      addPluginLog(`${type} assigned (streaming from remote).`);
    }
  };


  const generateSubtitles = async () => {
    try {
      const result = await api.request('/video/subtitles', {
        method: 'POST',
        body: JSON.stringify({ scenes }),
      });
      setSubtitlesEnabled(true);
      addPluginLog(`Generated ${result.format?.toUpperCase() || 'SRT'} captions for the timeline.`);
    } catch (error) {
      addPluginLog('Subtitle generation failed.');
    }
  };

  // Fetch matching media for scenes
  useEffect(() => {
    if (activePanel === 'source' || activePanel === 'media') {
      const fetchLocal = async () => {
        try {
          const data = await api.getLocalMedia();
          if (data && data.media) setLocalMedia(data.media);
        } catch (e) {
          console.error(e);
        }
      };
      fetchLocal();
    }
  }, [activePanel]);

  useEffect(() => {
    if (!script) return;
    
    const fetchMedia = async () => {
      setIsFetchingMedia(true);
      try {
        const updatedScenes = [...scenes];
        for (let i = 0; i < updatedScenes.length; i++) {
          const scene = updatedScenes[i];
          try {
            const match = await api.request('/media/match', {
              method: 'POST',
              body: JSON.stringify({ visualDescription: scene.visualDescription || scene.name })
            });
            if (match.videos && match.videos.length > 0) {
              const video = match.videos[0];
              const videoFile = video.files?.find((file) => file.quality === 'hd' && file.type === 'video/mp4') || video.files?.find((file) => file.type === 'video/mp4') || video.files?.[0];
              updatedScenes[i].mediaType = 'video';
              updatedScenes[i].mediaUrl = videoFile?.link || null;
              updatedScenes[i].mediaThumb = video.thumbnail || video.image;
            } else if (match.images && match.images.length > 0) {
              const image = match.images[0];
              updatedScenes[i].mediaType = 'image';
              updatedScenes[i].mediaUrl = image.original || image.large || image.url;
              updatedScenes[i].mediaThumb = image.thumbnail || image.src?.medium;
            }
          } catch (err) {
            console.error('Failed to match media for scene', scene.id, err);
          }
        }
        setScenes(updatedScenes);
      } finally {
        setIsFetchingMedia(false);
      }
    };
    fetchMedia();
  }, [script]);

  const handleAutoEdit = async () => {
    setAutoEditRunning(true);
    setJobStatus(null);
    setStatusMessage('AI editor is preparing the render pipeline...');
    try {
      const response = await api.createVideo({
        script: script || { scenes },
        settings: {
          colorGrade: selectedGrade,
          transition: selectedTransition,
          subtitles: subtitlesEnabled,
          watermark: watermarkEnabled ? { position: watermarkPosition, opacity: watermarkOpacity } : null,
          plugins: enabledPlugins,
          music: selectedMusic,
          voice,
          export: selectedExportPreset,
          colorAdjustments: { brightness, contrast, saturation },
        }
      });
      setJobStatus({ id: response.jobId, status: response.status, progress: 0 });
      addPluginLog(`Render job ${response.jobId?.slice(-6) || ''} started with ${enabledPlugins.length} AI plugins.`);
      let attempts = 0;
      const poll = setInterval(async () => {
        attempts += 1;
        try {
          const status = await api.getVideoStatus(response.jobId);
          setJobStatus(status);
          setStatusMessage(`Render status: ${status.status?.replaceAll('_', ' ')} (${status.progress || 0}%)`);
          if (status.status === 'completed' || status.status === 'failed' || attempts > 30) {
            clearInterval(poll);
            setAutoEditRunning(false);
            if (status.status === 'completed') {
              setSelectedGrade((grade) => grade === 'none' ? 'cinematic' : grade);
              setSubtitlesEnabled(true);
              addPluginLog('AI render completed and preview settings updated.');
            }
          }
        } catch (error) {
          clearInterval(poll);
          setAutoEditRunning(false);
          setStatusMessage('Render started, but live status polling failed.');
        }
      }, 1500);
    } catch (error) {
      console.error('Failed to start auto edit', error);
      setAutoEditRunning(false);
      setStatusMessage('AI auto-edit failed to start.');
    }
  };

  const progress = clamp((currentTime / Math.max(totalDuration, 1)) * 100, 0, 100);

  return (
    <div className="video-editor">
      {/* Page Header */}
      <div className="video-editor__top-bar">
        <div className="video-editor__top-left">
          <Film size={20} color="var(--color-primary-light)" />
          <h1 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>Video Editor</h1>
          <span className="badge badge--primary">Draft</span>
        </div>
        <div className="video-editor__top-actions">
          <button
            className={`btn ${autoEditRunning ? 'btn--secondary' : 'btn--accent'} btn--sm`}
            onClick={handleAutoEdit}
            disabled={autoEditRunning}
            id="auto-edit-btn"
          >
            {autoEditRunning ? (
              <>
                <div className="spinner" style={{ width: '14px', height: '14px', borderWidth: '2px' }} />
                AI Editing...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                AI Auto-Edit
              </>
            )}
          </button>
          <button className="btn btn--ghost btn--sm" id="preview-btn">
            <Eye size={16} /> Preview
          </button>
          <button className="btn btn--primary btn--sm" id="export-btn">
            <Download size={16} /> Export {selectedExportPreset.aspect}
          </button>
        </div>
      </div>

      <div className="video-editor__main">
        {/* Left Tool Panel */}
        <div className="video-editor__tool-sidebar">
          {toolPanels.map((panel) => {
            const Icon = panel.icon;
            return (
              <button
                key={panel.id}
                className={`video-editor__tool-btn ${activePanel === panel.id ? 'video-editor__tool-btn--active' : ''}`}
                onClick={() => setActivePanel(panel.id)}
                title={panel.label}
                id={`tool-${panel.id}`}
              >
                <Icon size={18} />
                <span>{panel.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tool Detail Panel */}
        <div className="video-editor__tool-panel glass-card glass-card--static">
          <h3 className="video-editor__panel-title">
            {toolPanels.find(p => p.id === activePanel)?.label}
          </h3>

          {activePanel === 'scenes' && (
            <div className="video-editor__scenes-panel">
              {isFetchingMedia && (
                <div style={{ padding: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--color-primary)', textAlign: 'center' }}>
                  <div className="spinner" style={{ width: '12px', height: '12px', borderWidth: '2px', display: 'inline-block', marginRight: '4px' }} />
                  Finding matching stock footage...
                </div>
              )}
              {scenes.map((scene) => (
                <div
                  key={scene.id}
                  className={`video-editor__scene-item ${selectedScene === scene.id ? 'video-editor__scene-item--active' : ''}`}
                  onClick={() => selectScene(scene.id)}
                >
                  <div className="video-editor__scene-thumb" style={{ borderLeftColor: scene.color, backgroundImage: scene.mediaThumb ? `url(${scene.mediaThumb})` : 'none', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    {!scene.mediaThumb && <Film size={14} style={{ color: scene.color }} />}
                  </div>
                  <div className="video-editor__scene-info">
                    <span className="video-editor__scene-name">{scene.name}</span>
                    <span className="video-editor__scene-dur">{scene.duration}s</span>
                  </div>
                  <div className="video-editor__scene-actions">
                    <button type="button" onClick={(e) => { e.stopPropagation(); moveScene(scene.id, -1); }} title="Move up">
                      <ChevronUp size={12} />
                    </button>
                    <button type="button" onClick={(e) => { e.stopPropagation(); moveScene(scene.id, 1); }} title="Move down">
                      <ChevronDown size={12} />
                    </button>
                  </div>
                </div>
              ))}
              <button className="btn btn--ghost btn--sm" style={{ width: '100%', marginTop: 'var(--space-2)' }} onClick={addScene}>
                <Plus size={14} /> Add Scene
              </button>
              {activeScene && (
                <div className="video-editor__inspector">
                  <label className="label">Selected Scene</label>
                  <input className="input" value={activeScene.name || ''} onChange={(e) => updateActiveScene({ name: e.target.value })} />
                  <label className="label" style={{ marginTop: 'var(--space-3)' }}>Duration: {activeScene.duration}s</label>
                  <input className="video-editor__slider" type="range" min="3" max="30" value={activeScene.duration || 6} onChange={(e) => updateActiveScene({ duration: Number(e.target.value) })} />
                  <span className="video-editor__scene-time">Playhead in scene: {formatTime(sceneLocalTime)} / {formatTime(activeScene.duration || 0)}</span>
                  <label className="label" style={{ marginTop: 'var(--space-3)' }}>Narration</label>
                  <textarea className="textarea video-editor__textarea" value={activeScene.narration || ''} onChange={(e) => updateActiveScene({ narration: e.target.value })} />
                </div>
              )}
            </div>
          )}

          {activePanel === 'ai' && (
            <div className="video-editor__ai-panel">
              <div className="video-editor__status-card">
                <Sparkles size={18} color="var(--color-primary-light)" />
                <div>
                  <strong>AI Editing Console</strong>
                  <span>{statusMessage}</span>
                </div>
              </div>
              {jobStatus && (
                <div className="video-editor__job-card">
                  <div className="video-editor__job-row">
                    <span>{jobStatus.status?.replaceAll('_', ' ')}</span>
                    <strong>{jobStatus.progress || 0}%</strong>
                  </div>
                  <div className="video-editor__job-progress">
                    <div style={{ width: `${jobStatus.progress || 0}%` }} />
                  </div>
                </div>
              )}
              <button className="btn btn--accent btn--sm" style={{ width: '100%' }} onClick={handleAutoEdit} disabled={autoEditRunning}>
                {autoEditRunning ? <RefreshCw size={14} /> : <Bot size={14} />} Run Full AI Edit
              </button>
              <div className="divider" />
              <label className="label">Fast Actions</label>
              <div className="video-editor__action-grid">
                {aiPlugins.slice(0, 4).map((plugin) => (
                  <button key={plugin.id} className="video-editor__action-btn" onClick={() => runPlugin(plugin.id)}>
                    <Zap size={13} />
                    {plugin.setting}
                  </button>
                ))}
              </div>
              <div className="divider" />
              <label className="label">Activity</label>
              <div className="video-editor__log">
                {pluginLog.map((item, index) => (
                  <div key={`${item}-${index}`} className="video-editor__log-item">
                    <CheckCircle2 size={12} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activePanel === 'plugins' && (
            <div className="video-editor__plugins-panel">
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-3)' }}>
                Enable plugin modules, then run them individually or through AI Auto-Edit.
              </p>
              {aiPlugins.map((plugin) => {
                const enabled = enabledPlugins.includes(plugin.id);
                return (
                  <div key={plugin.id} className={`video-editor__plugin-card ${enabled ? 'video-editor__plugin-card--enabled' : ''}`}>
                    <div className="video-editor__plugin-head">
                      <div>
                        <strong>{plugin.name}</strong>
                        <span>{plugin.type}</span>
                      </div>
                      <button className={`video-editor__toggle ${enabled ? 'video-editor__toggle--on' : ''}`} onClick={() => togglePlugin(plugin.id)}>
                        <div className="video-editor__toggle-knob" />
                      </button>
                    </div>
                    <p>{plugin.description}</p>
                    <button className="btn btn--ghost btn--sm" style={{ width: '100%' }} onClick={() => runPlugin(plugin.id)}>
                      <Wand2 size={13} /> Apply Plugin
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {activePanel === 'color' && (
            <div className="video-editor__color-panel">
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-4)' }}>
                Apply color grading presets to your video
              </p>
              <div className="video-editor__color-grid">
                {colorGrades.map((grade) => (
                  <button
                    key={grade.id}
                    className={`video-editor__color-preset ${selectedGrade === grade.id ? 'video-editor__color-preset--active' : ''}`}
                    onClick={() => setSelectedGrade(grade.id)}
                    id={`color-${grade.id}`}
                  >
                    <div className="video-editor__color-swatch" style={{ background: grade.preview }} />
                    <span>{grade.name}</span>
                  </button>
                ))}
              </div>

              <div className="divider" />

              <div className="video-editor__sliders">
                <label className="label">Brightness</label>
                <input type="range" min="0" max="200" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="video-editor__slider" />
                <label className="label" style={{ marginTop: 'var(--space-3)' }}>Contrast</label>
                <input type="range" min="0" max="200" value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="video-editor__slider" />
                <label className="label" style={{ marginTop: 'var(--space-3)' }}>Saturation</label>
                <input type="range" min="0" max="200" value={saturation} onChange={(e) => setSaturation(Number(e.target.value))} className="video-editor__slider" />
              </div>
            </div>
          )}

          {activePanel === 'subtitles' && (
            <div className="video-editor__subtitles-panel">
              <div className="video-editor__toggle-row">
                <span>Auto-Generate Subtitles</span>
                <button
                  className={`video-editor__toggle ${subtitlesEnabled ? 'video-editor__toggle--on' : ''}`}
                  onClick={() => setSubtitlesEnabled(!subtitlesEnabled)}
                  id="subtitles-toggle"
                >
                  <div className="video-editor__toggle-knob" />
                </button>
              </div>

              {subtitlesEnabled && (
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  <div>
                    <label className="label">Font Style</label>
                    <select className="select" defaultValue="modern">
                      <option value="modern">Modern (Sans-serif)</option>
                      <option value="classic">Classic (Serif)</option>
                      <option value="bold">Bold Impact</option>
                      <option value="handwritten">Handwritten</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Position</label>
                    <select className="select" defaultValue="bottom">
                      <option value="top">Top</option>
                      <option value="center">Center</option>
                      <option value="bottom">Bottom</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Font Size</label>
                    <input type="range" min="12" max="48" defaultValue="24" className="video-editor__slider" />
                  </div>
                  <button className="btn btn--primary btn--sm" style={{ width: '100%' }} onClick={generateSubtitles}>
                    <Zap size={14} /> Generate Subtitles
                  </button>
                </div>
              )}

              <div className="divider" />

              <div className="video-editor__toggle-row">
                <span>Closed Captions (CC)</span>
                <button
                  className={`video-editor__toggle ${subtitlesEnabled ? 'video-editor__toggle--on' : ''}`}
                  id="cc-toggle"
                >
                  <div className="video-editor__toggle-knob" />
                </button>
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                Generate accessibility-compliant closed captions with speaker labels and sound descriptions.
              </p>
            </div>
          )}

          {activePanel === 'effects' && (
            <div className="video-editor__effects-panel">
              <label className="label">Transition Between Scenes</label>
              <select
                className="select"
                value={selectedTransition}
                onChange={(e) => setSelectedTransition(e.target.value)}
                id="transition-select"
              >
                {transitions.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>

              <div className="divider" />

              <label className="label">Transition Duration</label>
              <input type="range" min="100" max="2000" defaultValue="500" className="video-editor__slider" />
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>500ms</span>

              <div className="divider" />

              <label className="label">Ken Burns Effect</label>
              <div className="video-editor__toggle-row">
                <span style={{ fontSize: 'var(--text-sm)' }}>Enable zoom/pan on images</span>
                <button className="video-editor__toggle video-editor__toggle--on" id="ken-burns-toggle">
                  <div className="video-editor__toggle-knob" />
                </button>
              </div>

              <div className="divider" />

              <label className="label">Export Preset</label>
              <div className="video-editor__preset-list">
                {exportPresets.map((preset) => {
                  const Icon = preset.icon;
                  return (
                    <button key={preset.id} className={`video-editor__preset-card ${selectedExport === preset.id ? 'video-editor__preset-card--active' : ''}`} onClick={() => setSelectedExport(preset.id)}>
                      <Icon size={15} />
                      <span>{preset.name}</span>
                      <small>{preset.aspect} · {preset.resolution}</small>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activePanel === 'watermark' && (
            <div className="video-editor__watermark-panel">
              <div className="video-editor__toggle-row">
                <span>Enable Watermark</span>
                <button
                  className={`video-editor__toggle ${watermarkEnabled ? 'video-editor__toggle--on' : ''}`}
                  onClick={() => setWatermarkEnabled(!watermarkEnabled)}
                  id="watermark-toggle"
                >
                  <div className="video-editor__toggle-knob" />
                </button>
              </div>

              {watermarkEnabled && (
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  <div>
                    <label className="label">Watermark Text / Logo</label>
                    <input type="text" className="input" placeholder="VidForge AI" defaultValue="VidForge AI" />
                  </div>
                  <div>
                    <label className="label">Position</label>
                    <div className="video-editor__position-grid">
                      {['top-left', 'top-right', 'bottom-left', 'bottom-right', 'center'].map((pos) => (
                        <button
                          key={pos}
                          className={`video-editor__position-btn ${watermarkPosition === pos ? 'video-editor__position-btn--active' : ''}`}
                          onClick={() => setWatermarkPosition(pos)}
                        >
                          {pos.replace('-', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="label">Opacity: {watermarkOpacity}%</label>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={watermarkOpacity}
                      onChange={(e) => setWatermarkOpacity(e.target.value)}
                      className="video-editor__slider"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {activePanel === 'text' && (
            <div className="video-editor__text-panel">
              <button className="btn btn--secondary btn--sm" style={{ width: '100%', marginBottom: 'var(--space-3)' }}>
                <Plus size={14} /> Add Text Overlay
              </button>
              <div>
                <label className="label">Text Content</label>
                <input type="text" className="input" placeholder="Enter text..." value={textOverlay} onChange={(e) => setTextOverlay(e.target.value)} />
              </div>
              <div style={{ marginTop: 'var(--space-3)' }}>
                <label className="label">Font Family</label>
                <select className="select" defaultValue="inter">
                  <option value="inter">Inter</option>
                  <option value="roboto">Roboto</option>
                  <option value="montserrat">Montserrat</option>
                  <option value="playfair">Playfair Display</option>
                </select>
              </div>
              <div style={{ marginTop: 'var(--space-3)' }}>
                <label className="label">Animation</label>
                <select className="select" defaultValue="fade">
                  <option value="none">None</option>
                  <option value="fade">Fade In</option>
                  <option value="slide">Slide Up</option>
                  <option value="typewriter">Typewriter</option>
                  <option value="bounce">Bounce</option>
                </select>
              </div>
            </div>
          )}

          {activePanel === 'source' && (
            <div className="video-editor__media-panel">
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-3)' }}>
                Your local library of uploaded and downloaded media.
              </p>
              <div className="video-editor__media-grid">
                {localMedia.length === 0 && (
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', gridColumn: '1 / -1', textAlign: 'center', padding: 'var(--space-4) 0' }}>
                    No local media found. Upload some below or download from Stock Media.
                  </p>
                )}
                {localMedia.map((item, index) => {
                  const isImage = item.path.endsWith('.jpg') || item.path.endsWith('.png');
                  const thumb = isImage ? (import.meta.env.VITE_API_URL?.replace('/api', '') || '') + item.path : null;
                  const videoUrl = !isImage ? (import.meta.env.VITE_API_URL?.replace('/api', '') || '') + item.path : null;
                  return (
                    <div key={item.name || index} className="video-editor__media-thumb" onClick={() => applyMediaToScene(item)}>
                      <div style={{
                        width: '100%',
                        height: '80px',
                        borderRadius: 'var(--radius-sm)',
                        background: thumb ? `url(${thumb}) center/cover` : `linear-gradient(${45 + (index + 1) * 30}deg, rgba(108,92,231,0.2) 0%, rgba(0,210,255,0.2) 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        overflow: 'hidden'
                      }}>
                        {videoUrl && (
                          <video
                            src={`${videoUrl}#t=0.1`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
                            muted
                            playsInline
                            preload="metadata"
                            onMouseOver={e => e.target.play().catch(() => {})}
                            onMouseOut={e => { e.target.pause(); e.target.currentTime = 0.1; }}
                          />
                        )}
                        {!thumb && !videoUrl && (isImage ? <Image size={20} color="var(--text-tertiary)" /> : <Film size={20} color="var(--text-tertiary)" />)}
                        <button
                          className="btn btn--icon"
                          style={{
                            position: 'absolute',
                            top: '4px',
                            right: '4px',
                            background: 'rgba(0,0,0,0.6)',
                            border: 'none',
                            color: 'var(--text-secondary)',
                            width: '24px',
                            height: '24px',
                            padding: '4px',
                          }}
                          onClick={(e) => handleDeleteLocalMedia(e, item.name)}
                          title="Delete media"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                      <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block', padding: '0 4px' }}>
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
              <label className="btn btn--ghost btn--sm" style={{ width: '100%', marginTop: 'var(--space-2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                {isUploading ? <RefreshCw size={14} className="spin" /> : <Plus size={14} />}
                {isUploading ? 'Uploading...' : 'Upload Media'}
                <input type="file" style={{ display: 'none' }} accept="video/mp4,video/webm,image/jpeg,image/png" onChange={handleFileUpload} disabled={isUploading} />
              </label>
            </div>
          )}

          {activePanel === 'media' && (
            <div className="video-editor__media-panel">
              <div className="video-editor__segmented">
                <button className={mediaType === 'video' ? 'video-editor__segmented-btn video-editor__segmented-btn--active' : 'video-editor__segmented-btn'} onClick={() => { setMediaType('video'); setMediaResults([]); }}>
                  <Film size={13} /> Videos
                </button>
                <button className={mediaType === 'image' ? 'video-editor__segmented-btn video-editor__segmented-btn--active' : 'video-editor__segmented-btn'} onClick={() => { setMediaType('image'); setMediaResults([]); }}>
                  <Image size={13} /> Images
                </button>
              </div>
              
              <div className="video-editor__search-row">
                <input type="text" className="input" placeholder={`Search stock ${mediaType}s...`} id="media-search" value={mediaSearch} onChange={(e) => setMediaSearch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleMediaSearch()} />
                <button className="btn btn--primary btn--icon" onClick={handleMediaSearch} disabled={mediaLoading}>
                  {mediaLoading ? <RefreshCw size={14} /> : <Search size={14} />}
                </button>
              </div>
              
              {!mediaResults.length && (
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-3)' }}>
                  Search Pexels stock {mediaType}s. Demo cards below still assign placeholders if no API key is configured.
                </p>
              )}
              
              <div className="video-editor__media-grid">
                {mediaResults.map((item, index) => {
                  const thumb = item.thumbnail || item.image || item.small || item.large || item.video_pictures?.[0]?.picture;
                  return (
                  <div key={item.id || index} className="video-editor__media-thumb" onClick={() => applyMediaToScene(item)}>
                    <div style={{
                      width: '100%',
                      height: '80px',
                      borderRadius: 'var(--radius-sm)',
                      background: thumb ? `url(${thumb}) center/cover` : `linear-gradient(${45 + (index + 1) * 30}deg, ${
                        ['rgba(108,92,231,0.3)', 'rgba(0,210,255,0.3)', 'rgba(255,107,107,0.3)'][index % 3]
                      } 0%, ${['rgba(0,210,255,0.2)', 'rgba(255,107,107,0.2)', 'rgba(108,92,231,0.2)'][index % 3]} 100%)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      {!thumb && <Image size={20} color="var(--text-tertiary)" />}
                    </div>
                    <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block', padding: '0 4px' }}>
                      {`${item.user || 'Pexels'} · Use`}
                    </span>
                  </div>
                );})}
              </div>
            </div>
          )}

          {activePanel === 'audio' && (
            <div className="video-editor__audio-panel">
              <div>
                <label className="label">Voice</label>
                <select className="select" value={voice} onChange={(e) => setVoice(e.target.value)}>
                  <option value="alloy">Alloy (Neutral)</option>
                  <option value="echo">Echo (Male)</option>
                  <option value="fable">Fable (Female)</option>
                  <option value="onyx">Onyx (Deep Male)</option>
                  <option value="nova">Nova (Female)</option>
                  <option value="shimmer">Shimmer (Soft Female)</option>
                </select>
              </div>
              <button className="btn btn--secondary btn--sm" style={{ width: '100%', marginTop: 'var(--space-3)' }} onClick={() => addPluginLog(`Voiceover queued with ${voice} voice.`)}>
                <Mic size={14} /> Generate Voiceover
              </button>

              <div className="divider" />

              <label className="label">Background Music</label>
                {['Ambient Electronic', 'Cinematic Orchestra', 'Lo-fi Chill', 'Corporate Upbeat', 'Epic Trailer'].map((track) => (
                <div key={track} className={`video-editor__music-item ${selectedMusic === track ? 'video-editor__music-item--active' : ''}`}>
                  <Play size={14} color="var(--color-primary-light)" />
                  <span style={{ fontSize: 'var(--text-sm)', flex: 1 }}>{track}</span>
                  <button className="btn btn--ghost btn--sm" style={{ padding: '4px 8px' }} onClick={() => { setSelectedMusic(track); addPluginLog(`${track} selected as background music.`); }}>Use</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Main Canvas / Preview */}
        <div className="video-editor__canvas">
          <div className="video-editor__preview glass-card glass-card--static">
            <div className="video-editor__preview-area">
              <div
                className={`video-editor__preview-frame ${currentScene?.mediaType === 'video' && currentScene?.mediaUrl ? 'video-editor__preview-frame--video' : ''}`}
                style={{
                  aspectRatio: selectedExportPreset.aspect.replace(':', ' / '),
                  filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
                  backgroundImage: currentScene?.mediaThumb && currentScene?.mediaType !== 'video' ? `linear-gradient(180deg, rgba(10,10,27,0.2), rgba(10,10,27,0.78)), url(${currentScene.mediaThumb})` : undefined,
                }}
              >
                {currentScene?.mediaType === 'video' && currentScene?.mediaUrl && (
                  <video
                    ref={previewVideoRef}
                    key={currentScene.mediaUrl}
                    className="video-editor__preview-video"
                    src={currentScene.mediaUrl}
                    poster={currentScene.mediaThumb || undefined}
                    muted={muted}
                    autoPlay={isPlaying}
                    loop
                    playsInline
                    controls={false}
                    onLoadedMetadata={(e) => {
                      e.target.currentTime = sceneLocalTime;
                    }}
                  />
                )}
                {currentScene?.mediaType === 'image' && currentScene?.mediaUrl && (
                  <img className="video-editor__preview-image" src={currentScene.mediaUrl} alt={currentScene.name || 'Selected scene media'} />
                )}
                <div className="video-editor__preview-content">
                  {!currentScene?.mediaUrl && <Film size={48} color="var(--text-disabled)" />}
                  <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-2)' }}>
                    {currentScene?.name || 'Video Preview'}
                  </span>
                  <small>{currentScene?.mediaType === 'video' ? 'Video clip' : currentScene?.mediaType === 'image' ? 'Image layer' : selectedExportPreset.name} · {selectedExportPreset.resolution}</small>
                </div>
                {selectedGrade !== 'none' && (
                  <span className="badge badge--primary" style={{ marginTop: 'var(--space-2)' }}>
                    {colorGrades.find(g => g.id === selectedGrade)?.name} Grade Applied
                  </span>
                )}
                {textOverlay && <div className="video-editor__preview-text">{textOverlay}</div>}
                {watermarkEnabled && (
                  <div
                    className="video-editor__preview-watermark"
                    style={{
                      [watermarkPosition.includes('top') ? 'top' : 'bottom']: '12px',
                      [watermarkPosition.includes('left') ? 'left' : watermarkPosition === 'center' ? 'left' : 'right']: watermarkPosition === 'center' ? '50%' : '12px',
                      transform: watermarkPosition === 'center' ? 'translateX(-50%)' : 'none',
                      opacity: watermarkOpacity / 100,
                    }}
                  >
                    VidForge AI
                  </div>
                )}
                {subtitlesEnabled && (
                  <div className="video-editor__preview-subtitle">
                    {currentScene?.narration || 'AI-generated captions appear here.'}
                  </div>
                )}
                <div className="video-editor__preview-scene-progress">
                  <span>{formatTime(currentSegment?.start || 0)}</span>
                  <div>
                    <i style={{ width: `${activeSegment ? clamp((sceneLocalTime / Math.max(activeSegment.duration, 1)) * 100, 0, 100) : 0}%` }} />
                  </div>
                  <span>{formatTime(currentSegment?.end || totalDuration)}</span>
                </div>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="video-editor__controls">
              <div className="video-editor__controls-left">
                <button className="btn btn--ghost btn--icon" onClick={jumpToPreviousCut}>
                  <SkipBack size={16} />
                </button>
                <button
                  className="btn btn--primary btn--icon"
                  onClick={() => setIsPlaying(!isPlaying)}
                  id="play-pause-btn"
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button className="btn btn--ghost btn--icon" onClick={jumpToNextCut}>
                  <SkipForward size={16} />
                </button>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                  {formatTime(currentTime)} / {formatTime(totalDuration)}
                </span>
              </div>
              <div className="video-editor__controls-right">
                <button className="btn btn--ghost btn--icon" onClick={() => setMuted(!muted)}>
                  {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={muted ? 0 : volume}
                  onChange={(e) => { setVolume(e.target.value); setMuted(false); }}
                  className="video-editor__volume-slider"
                />
                <button className="btn btn--ghost btn--icon">
                  <Maximize size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="video-editor__timeline glass-card glass-card--static">
            <div className="video-editor__timeline-header">
              <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', color: 'var(--text-tertiary)' }}>
                TIMELINE
              </span>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <button className="btn btn--ghost btn--sm" style={{ padding: '4px 8px' }} onClick={splitSelectedScene}>
                  <Scissors size={12} /> Split
                </button>
                <button className="btn btn--ghost btn--sm" style={{ padding: '4px 8px' }} onClick={deleteSelectedScene}>
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            </div>

            {/* Progress Scrubber */}
            <div className="video-editor__scrubber">
              <div
                className="video-editor__scrubber-fill"
                style={{ width: `${progress}%` }}
              />
              <div
                className="video-editor__scrubber-head"
                style={{ left: `${progress}%` }}
              />
              <input
                type="range"
                min="0"
                max={totalDuration}
                step="0.1"
                value={currentTime}
                onChange={(e) => seekTo(Number(e.target.value))}
                className="video-editor__scrubber-input"
              />
            </div>

            {/* Video Track */}
            <div className="video-editor__track">
              <div className="video-editor__track-label">
                <Film size={12} />
                Video
              </div>
              <div className="video-editor__track-clips video-editor__track-clips--interactive">
                <div className="video-editor__timeline-playhead" style={{ left: `${progress}%` }} />
                {timelineSegments.map(({ scene, start, duration }) => (
                  <div
                    key={scene.id}
                    className={`video-editor__clip ${selectedScene === scene.id ? 'video-editor__clip--active' : ''}`}
                    draggable
                    onClick={() => selectScene(scene.id)}
                    onDragStart={() => setDraggedSceneId(scene.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => reorderScene(draggedSceneId, scene.id)}
                    style={{
                      flex: duration,
                      borderLeftColor: scene.color,
                      background: scene.mediaThumb ? `linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 100%), url(${scene.mediaThumb}) no-repeat center/cover` : `linear-gradient(90deg, ${scene.color}22 0%, transparent 100%)`,
                    }}
                    title={`${scene.name} · ${formatTime(start)} - ${formatTime(start + duration)} (${duration}s)`}
                  >
                    <span>{scene.name}</span>
                    <small>{formatTime(start)} · {duration}s</small>
                  </div>
                ))}
              </div>
            </div>

            {/* Audio Tracks */}
            {audioTracks.map((track) => (
              <div key={track.id} className="video-editor__track">
                <div className="video-editor__track-label">
                  {track.type === 'voice' ? <Volume2 size={12} /> : 
                   track.type === 'music' ? <Music size={12} /> : <Zap size={12} />}
                  {track.name}
                </div>
                <div className="video-editor__track-clips">
                  <div className="video-editor__timeline-playhead" style={{ left: `${progress}%` }} />
                  <div
                    className="video-editor__clip video-editor__clip--audio"
                    style={{
                      flex: 1,
                      borderLeftColor: track.color,
                      background: `linear-gradient(90deg, ${track.color}18 0%, transparent 100%)`,
                    }}
                  >
                    <div className="video-editor__waveform">
                      {Array.from({ length: 60 }, (_, i) => (
                        <div
                          key={i}
                          className="video-editor__waveform-bar"
                          style={{
                            height: `${20 + Math.abs(Math.sin((i + track.id.length) * 0.5)) * 45}%`,
                            background: track.color,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Subtitle Track */}
            {subtitlesEnabled && (
              <div className="video-editor__track">
                <div className="video-editor__track-label">
                  <Subtitles size={12} />
                  Subtitles
                </div>
                <div className="video-editor__track-clips">
                  <div className="video-editor__timeline-playhead" style={{ left: `${progress}%` }} />
                  {timelineSegments.map(({ scene, duration }) => (
                    <div
                      key={`sub-${scene.id}`}
                      className={`video-editor__clip video-editor__clip--subtitle ${selectedScene === scene.id ? 'video-editor__clip--active' : ''}`}
                      onClick={() => selectScene(scene.id)}
                      style={{ flex: duration }}
                    >
                      <Type size={10} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoEditor;
