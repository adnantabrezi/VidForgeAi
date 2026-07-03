/**
 * Analytics & Prediction Routes
 */
import { Router } from 'express';
import analyticsService from '../services/analytics.js';
import claude from '../services/claude.js';

const router = Router();

/**
 * POST /api/analytics/predict
 * Get engagement predictions for a video
 */
router.post('/predict', (req, res) => {
  const { title, description, duration, contentType, platform } = req.body;

  const predictions = analyticsService.predictEngagement({
    title: title || 'Untitled Video',
    description: description || '',
    duration: duration || 180,
    contentType: contentType || 'educational',
    platform: platform || 'youtube',
  });

  res.json({ predictions });
});

/**
 * POST /api/analytics/optimize
 * Optimize title and description with AI
 */
router.post('/optimize', async (req, res, next) => {
  try {
    const { title, description, platform } = req.body;

    const result = await claude.optimizeContent({
      title: title || '',
      description: description || '',
      platform: platform || 'youtube',
    });

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/analytics/best-time
 * Get best posting times for a platform
 */
router.get('/best-time', (req, res) => {
  const { platform = 'youtube' } = req.query;
  const times = analyticsService.getBestPostingTimes(platform);
  const metrics = analyticsService.getPlatformMetrics(platform);

  res.json({ platform, times, metrics });
});

/**
 * GET /api/analytics/platforms
 * Get metrics for all platforms
 */
router.get('/platforms', (req, res) => {
  const platforms = ['youtube', 'tiktok', 'instagram-reel', 'twitter', 'linkedin'];
  const data = platforms.map((p) => ({
    platform: p,
    ...analyticsService.getPlatformMetrics(p),
  }));

  res.json({ platforms: data });
});

export default router;
