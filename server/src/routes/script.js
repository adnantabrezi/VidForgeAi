/**
 * Script Generation Routes
 */
import { Router } from 'express';
import claude from '../services/claude.js';
import Script from '../models/Script.js';

const router = Router();

/**
 * POST /api/script/generate
 * Generate a new video script using Claude AI
 */
router.post('/generate', async (req, res, next) => {
  try {
    const { topic, contentType, duration, tone, additionalNotes } = req.body;
    const userId = req.headers['x-user-id'] || 'anonymous';

    if (!topic) {
      return res.status(400).json({ error: 'Topic is required' });
    }

    const script = await claude.generateScript({
      topic,
      contentType: contentType || 'educational',
      duration: duration || 180,
      tone: tone || 'Professional',
      additionalNotes,
    });

    const savedScript = await Script.create({
      userId,
      ...script,
      topic,
      contentType: contentType || 'educational',
      targetDuration: duration || 180,
      tone: tone || 'Professional'
    });

    res.json({ script: savedScript });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/script/variations
 * Generate variations of an existing script
 */
router.post('/variations', async (req, res, next) => {
  try {
    const { scriptId, count } = req.body;
    let script = req.body.script;

    if (scriptId && !script) {
      script = await Script.findById(scriptId);
    }

    if (!script) {
      return res.status(404).json({ error: 'Script not found' });
    }

    const variations = await claude.generateVariations({
      script: script || req.body.script,
      count: count || 3,
    });

    res.json({ variations });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/script/
 * Get all saved scripts
 */
router.get('/', async (req, res, next) => {
  try {
    const userId = req.headers['x-user-id'] || 'anonymous';
    const scripts = await Script.find({ userId }).sort({ createdAt: -1 });
    res.json({ scripts });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/script/:id
 * Get a saved script by ID
 */
router.get('/:id', async (req, res, next) => {
  try {
    const script = await Script.findById(req.params.id);
    if (!script) {
      return res.status(404).json({ error: 'Script not found' });
    }
    res.json({ script });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/script/:id
 * Update a saved script
 */
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await Script.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    
    if (!updated) {
      return res.status(404).json({ error: 'Script not found' });
    }

    res.json({ script: updated });
  } catch (error) {
    next(error);
  }
});

export default router;
