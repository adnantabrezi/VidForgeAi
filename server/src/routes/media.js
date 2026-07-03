/**
 * Media Routes — Stock footage, images, and music
 */
import { Router } from 'express';
import { createWriteStream, existsSync, mkdirSync, unlinkSync, statSync } from 'fs';
import { join, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import stockMedia from '../services/stockMedia.js';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const uploadsDir = join(__dirname, '../../uploads/media');
const cacheDir = join(__dirname, '../../uploads/cache');

[uploadsDir, cacheDir].forEach((dir) => {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
});

const router = Router();

/**
 * GET /api/media/search
 * Search stock footage or images
 */
router.get('/search', async (req, res, next) => {
  try {
    const { query, type = 'video', per_page = 10, page = 1 } = req.query;

    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    let results;
    if (type === 'image') {
      results = await stockMedia.searchImages(query, parseInt(per_page), parseInt(page));
    } else {
      results = await stockMedia.searchVideos(query, parseInt(per_page), parseInt(page));
    }

    res.json(results);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/media/match
 * Find matching media for a visual description
 */
router.post('/match', async (req, res, next) => {
  try {
    const { visualDescription } = req.body;
    if (!visualDescription) {
      return res.status(400).json({ error: 'Visual description is required' });
    }

    const results = await stockMedia.findMatchingMedia(visualDescription);
    res.json(results);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/media/music
 * Get royalty-free music library
 */
router.get('/music', (req, res) => {
  const { mood, genre } = req.query;
  let library = stockMedia.getMusicLibrary();

  if (mood) {
    library = library.filter((t) => t.mood.toLowerCase() === mood.toLowerCase());
  }
  if (genre) {
    library = library.filter((t) => t.genre.toLowerCase() === genre.toLowerCase());
  }

  res.json({ tracks: library, total: library.length });
});

async function downloadFile(url, destPath) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to download: ${response.status}`);
  
  const { createWriteStream } = await import('fs');
  const fileStream = createWriteStream(destPath);
  const reader = response.body.getReader();
  
  await new Promise(async (resolve, reject) => {
    fileStream.on('error', reject);
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        fileStream.write(Buffer.from(value));
      }
      fileStream.end();
      fileStream.on('finish', resolve);
    } catch (err) {
      fileStream.destroy();
      reject(err);
    }
  });
  return destPath;
}

function sanitizeFilename(name) {
  return name.replace(/[^a-z0-9_-]/gi, '_').toLowerCase().slice(0, 64);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const ext = file.originalname.substring(file.originalname.lastIndexOf('.')) || '';
    const nameWithoutExt = file.originalname.substring(0, file.originalname.lastIndexOf('.')) || file.originalname;
    const safeName = sanitizeFilename(nameWithoutExt || 'upload');
    cb(null, `${safeName}-${Date.now()}${ext}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 100 * 1024 * 1024 } }); // 100MB limit

router.post('/upload', upload.single('file'), (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    const type = req.file.mimetype.startsWith('image/') ? 'image' : 'video';
    res.json({
      success: true,
      filename: req.file.filename,
      path: `/uploads/media/${req.file.filename}`,
      size: req.file.size,
      type,
    });
  } catch (error) {
    console.error('[Media] Upload failed:', error.message);
    next(error);
  }
});

router.post('/download', async (req, res, next) => {
  try {
    const { url, type = 'video', name } = req.body;
    if (!url) return res.status(400).json({ error: 'URL is required' });

    const ext = type === 'image' ? '.jpg' : '.mp4';
    const safeName = sanitizeFilename(name || Date.now().toString());
    const filename = `${safeName}-${Date.now()}${ext}`;
    const localPath = join(uploadsDir, filename);

    console.log(`[Media] Downloading ${url} to ${filename}`);
    await downloadFile(url, localPath);

    const stats = statSync(localPath);
    res.json({
      success: true,
      filename,
      path: `/uploads/media/${filename}`,
      size: stats.size,
      type,
    });
  } catch (error) {
    console.error('[Media] Download failed:', error.message);
    next(error);
  }
});

router.post('/download-batch', async (req, res, next) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items array is required' });
    }

    const results = [];
    const ext = '.mp4';

    for (const item of items.slice(0, 6)) {
      try {
        const url = item.url || item.link;
        if (!url) continue;

        const safeName = sanitizeFilename(item.name || `media-${Date.now()}`);
        const filename = `${safeName}-${Date.now()}${ext}`;
        const localPath = join(uploadsDir, filename);

        console.log(`[Media] Downloading ${url}`);
        await downloadFile(url, localPath);

        const stats = statSync(localPath);
        results.push({
          success: true,
          originalId: item.id,
          filename,
          path: `/uploads/media/${filename}`,
          size: stats.size,
          thumbnail: item.thumbnail,
        });
      } catch (err) {
        results.push({
          success: false,
          originalId: item.id,
          error: err.message,
        });
      }
    }

    res.json({ results, total: results.length });
  } catch (error) {
    console.error('[Media] Batch download failed:', error.message);
    next(error);
  }
});

router.get('/local', (req, res) => {
  try {
    if (!existsSync(uploadsDir)) {
      return res.json({ media: [], total: 0 });
    }
    
    import('fs').then(({ readdirSync, statSync }) => {
      const files = readdirSync(uploadsDir);
      const media = files
        .filter((f) => f.endsWith('.mp4') || f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.webm'))
        .map((f) => {
          const stats = statSync(join(uploadsDir, f));
          return {
            name: f,
            path: `/uploads/media/${f}`,
            size: stats.size,
            created: stats.birthtime,
          };
        });
      res.json({ media, total: media.length });
    }).catch(() => res.json({ media: [], total: 0 }));
  } catch (error) {
    res.json({ media: [], total: 0 });
  }
});

router.delete('/local/:filename', (req, res) => {
  try {
    const { filename } = req.params;
    const filePath = join(uploadsDir, basename(filename));
    if (existsSync(filePath)) {
      unlinkSync(filePath);
      res.json({ success: true, message: 'File deleted' });
    } else {
      res.status(404).json({ error: 'File not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete file' });
  }
});

export default router;
