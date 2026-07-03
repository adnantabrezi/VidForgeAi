/**
 * Platform Optimization Routes
 */
import { Router } from 'express';
import ffmpegService from '../services/ffmpeg.js';

const router = Router();

// Platform specifications
const platformSpecs = {
  youtube: {
    name: 'YouTube',
    icon: '▶',
    resolutions: ['3840x2160', '2560x1440', '1920x1080', '1280x720'],
    aspectRatio: '16:9',
    maxFileSize: '256GB',
    maxDuration: '12:00:00',
    formats: ['MP4', 'MOV', 'AVI', 'WebM'],
    recommendedFormat: 'MP4 (H.264)',
    recommendedResolution: '1920x1080',
    thumbnailSize: '1280x720',
  },
  tiktok: {
    name: 'TikTok',
    icon: '♪',
    resolutions: ['1080x1920'],
    aspectRatio: '9:16',
    maxFileSize: '287MB',
    maxDuration: '10:00',
    formats: ['MP4', 'MOV'],
    recommendedFormat: 'MP4 (H.264)',
    recommendedResolution: '1080x1920',
    thumbnailSize: '1080x1920',
  },
  'instagram-reel': {
    name: 'Instagram Reels',
    icon: '📷',
    resolutions: ['1080x1920'],
    aspectRatio: '9:16',
    maxFileSize: '4GB',
    maxDuration: '1:30',
    formats: ['MP4', 'MOV'],
    recommendedFormat: 'MP4 (H.264)',
    recommendedResolution: '1080x1920',
    thumbnailSize: '1080x1920',
  },
  'instagram-feed': {
    name: 'Instagram Feed',
    icon: '📷',
    resolutions: ['1080x1080', '1080x1350'],
    aspectRatio: '1:1 or 4:5',
    maxFileSize: '4GB',
    maxDuration: '1:00',
    formats: ['MP4', 'MOV'],
    recommendedFormat: 'MP4 (H.264)',
    recommendedResolution: '1080x1080',
    thumbnailSize: '1080x1080',
  },
  twitter: {
    name: 'Twitter/X',
    icon: '𝕏',
    resolutions: ['1920x1080', '1280x720'],
    aspectRatio: '16:9',
    maxFileSize: '512MB',
    maxDuration: '2:20',
    formats: ['MP4'],
    recommendedFormat: 'MP4 (H.264)',
    recommendedResolution: '1920x1080',
    thumbnailSize: '1920x1080',
  },
  linkedin: {
    name: 'LinkedIn',
    icon: 'in',
    resolutions: ['1920x1080', '1280x720'],
    aspectRatio: '16:9',
    maxFileSize: '5GB',
    maxDuration: '10:00',
    formats: ['MP4'],
    recommendedFormat: 'MP4 (H.264)',
    recommendedResolution: '1920x1080',
    thumbnailSize: '1920x1080',
  },
};

/**
 * GET /api/platform/specs
 * Get specifications for all platforms
 */
router.get('/specs', (req, res) => {
  const { platform } = req.query;

  if (platform && platformSpecs[platform]) {
    res.json({ platform: platformSpecs[platform] });
  } else {
    res.json({ platforms: platformSpecs });
  }
});

/**
 * POST /api/platform/resize
 * Resize video for a specific platform
 */
router.post('/resize', async (req, res, next) => {
  try {
    const { videoId, platform, quality = '1080p', format = 'mp4' } = req.body;

    if (!platform || !platformSpecs[platform]) {
      return res.status(400).json({
        error: 'Valid platform is required',
        validPlatforms: Object.keys(platformSpecs),
      });
    }

    const resizeParams = ffmpegService.getResizeParams(platform);
    const spec = platformSpecs[platform];

    res.json({
      success: true,
      platform: spec.name,
      resize: resizeParams,
      quality,
      format,
      message: `Video queued for resize to ${resizeParams.width}x${resizeParams.height} (${spec.aspectRatio}) in ${format.toUpperCase()}`,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/platform/thumbnail
 * Generate a thumbnail for a video
 */
router.post('/thumbnail', (req, res) => {
  const { videoId, platform = 'youtube', timestamp = 0 } = req.body;
  const spec = platformSpecs[platform] || platformSpecs.youtube;

  res.json({
    success: true,
    thumbnailSize: spec.thumbnailSize,
    platform: spec.name,
    message: 'Thumbnail generation queued. In production, returns the thumbnail image URL.',
    thumbnailUrl: null,
  });
});

export default router;
