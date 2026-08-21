import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { mkdirSync, existsSync } from 'fs';

// Routes
import scriptRoutes from './routes/script.js';
import videoRoutes from './routes/video.js';
import mediaRoutes from './routes/media.js';
import ttsRoutes from './routes/tts.js';
import analyticsRoutes from './routes/analytics.js';
import platformRoutes from './routes/platform.js';
import connectDB from './config/db.js';

dotenv.config({ path: join(dirname(fileURLToPath(import.meta.url)), '../../.env') });

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 3001;

// Ensure upload and output directories exist
const __dirname = dirname(fileURLToPath(import.meta.url));
const uploadsDir = join(__dirname, '../uploads');
const uploadsMediaDir = join(__dirname, '../uploads/media');
const outputDir = join(__dirname, '../output');
[uploadsDir, uploadsMediaDir, outputDir].forEach((dir) => {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
});

// Middleware
app.use(morgan('dev')); // Verbose HTTP logging
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static(uploadsDir));
app.use('/output', express.static(outputDir));

// API Routes
app.use('/api/script', scriptRoutes);
app.use('/api/video', videoRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/tts', ttsRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/platform', platformRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    services: {
      ollama: process.env.OLLAMA_MODEL || 'llama3.2:1b',
      claude: !!process.env.AWS_ACCESS_KEY_ID,
      pexels: !!process.env.PEXELS_API_KEY,
    },
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 VidForge AI Server running on http://localhost:${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
  console.log(`🦙 Ollama Model: ✅ Configured (${process.env.OLLAMA_MODEL || 'llama3.2:1b'})`);
  console.log(`🔑 AWS Bedrock: ${process.env.AWS_ACCESS_KEY_ID ? '✅ Configured' : '❌ Not configured'}`);
  console.log(`🖼️  Pexels API: ${process.env.PEXELS_API_KEY ? '✅ Configured' : '❌ Not configured'}\n`);
});

export default app;
