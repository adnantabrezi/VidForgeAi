/**
 * Video Creation & Editing Routes
 */
import { Router } from 'express';
import ffmpegService from '../services/ffmpeg.js';

const router = Router();

/**
 * POST /api/video/create
 * Create a video from a script
 */
router.post('/create', async (req, res, next) => {
  try {
    const { script, settings } = req.body;
    const userId = req.headers['x-user-id'] || 'anonymous';

    if (!script || !script.scenes) {
      return res.status(400).json({ error: 'Script with scenes is required' });
    }

    const result = await ffmpegService.createVideo({ script, settings, userId });
    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/video/:id/status
 * Get video processing status
 */
router.get('/:id/status', async (req, res, next) => {
  try {
    const job = await ffmpegService.getJob(req.params.id);
    if (!job) {
      return res.status(404).json({ error: 'Video job not found' });
    }

    res.json({
      id: job.id,
      status: job.status,
      progress: job.progress,
      outputPath: job.outputPath,
      error: job.error,
      createdAt: job.createdAt,
      updatedAt: job.updatedAt,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/video/:id/download
 * Download completed video
 */
router.get('/:id/download', async (req, res, next) => {
  try {
    const job = await ffmpegService.getJob(req.params.id);
    if (!job) {
      return res.status(404).json({ error: 'Video job not found' });
    }
    if (job.status !== 'completed') {
      return res.status(400).json({ error: 'Video is not ready for download', status: job.status });
    }

    // In production, serve the actual file
    res.json({
      downloadUrl: `/output/${job.id}.mp4`,
      status: 'ready',
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/video/subtitles
 * Generate subtitles for a script
 */
router.post('/subtitles', (req, res) => {
  const { scenes } = req.body;
  if (!scenes) {
    return res.status(400).json({ error: 'Scenes are required' });
  }

  const srt = ffmpegService.generateSRT(scenes);
  res.json({ srt, format: 'srt' });
});

export default router;
