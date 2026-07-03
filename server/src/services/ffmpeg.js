/**
 * FFmpeg Video Processing Service
 * Handles video assembly, transitions, color grading, watermarks, and resizing
 */

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import VideoJob from '../models/VideoJob.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = join(__dirname, '../../output');

// In-memory job tracker
const jobs = new Map();

class FFmpegService {
  constructor() {
    this.outputDir = outputDir;
    if (!existsSync(this.outputDir)) {
      mkdirSync(this.outputDir, { recursive: true });
    }
  }

  /**
   * Create a video assembly job from a script
   */
  async createVideo({ script, settings = {}, userId = 'anonymous' }) {
    const job = await VideoJob.create({
      userId,
      status: 'queued',
      progress: 0,
      scriptId: script._id || null,
      script, // Snapshot
      settings,
    });

    const jobId = job._id.toString();

    // Simulate async processing without awaiting so the request returns quickly
    this.processJob(jobId);

    return { jobId, status: 'queued' };
  }

  /**
   * Process a video creation job (simulated pipeline)
   */
  async processJob(jobId) {
    const job = await VideoJob.findById(jobId);
    if (!job) return;

    try {
      // Step 1: Gathering media
      await this.updateJob(jobId, { status: 'gathering_media', progress: 10 });
      await this.delay(2000);

      // Step 2: Generating voiceover
      await this.updateJob(jobId, { status: 'generating_voiceover', progress: 25 });
      await this.delay(2000);

      // Step 3: Assembling scenes
      await this.updateJob(jobId, { status: 'assembling_scenes', progress: 40 });
      await this.delay(3000);

      // Step 4: Applying transitions
      await this.updateJob(jobId, { status: 'applying_transitions', progress: 55 });
      await this.delay(1500);

      // Step 5: Color grading
      await this.updateJob(jobId, { status: 'color_grading', progress: 70 });
      await this.delay(1500);

      // Step 6: Adding subtitles
      await this.updateJob(jobId, { status: 'adding_subtitles', progress: 80 });
      await this.delay(1000);

      // Step 7: Adding watermark
      await this.updateJob(jobId, { status: 'adding_watermark', progress: 90 });
      await this.delay(1000);

      // Step 8: Encoding final output
      await this.updateJob(jobId, { status: 'encoding', progress: 95 });
      await this.delay(2000);

      // Complete
      const outputFilename = `vidforge_${jobId.toString().slice(0, 8)}.mp4`;
      await this.updateJob(jobId, {
        status: 'completed',
        progress: 100,
        outputPath: join(this.outputDir, outputFilename),
      });
    } catch (error) {
      await this.updateJob(jobId, {
        status: 'failed',
        error: error.message,
      });
    }
  }

  /**
   * Get color grading FFmpeg filter string
   */
  getColorGradeFilter(grade) {
    const filters = {
      cinematic: 'curves=r=0/0 0.3/0.25 0.7/0.75 1/1:g=0/0 0.3/0.2 0.7/0.7 1/0.9:b=0/0 0.3/0.35 0.7/0.65 1/0.85,eq=contrast=1.1:saturation=0.9',
      vintage: 'colorbalance=rs=0.1:gs=-0.05:bs=-0.1:rm=0.05:gm=0:bm=-0.05,eq=saturation=0.7:contrast=1.05',
      cool: 'colorbalance=rs=-0.1:gs=0:bs=0.15:rm=-0.05:gm=0.02:bm=0.1,eq=brightness=0.02',
      warm: 'colorbalance=rs=0.15:gs=0.05:bs=-0.1:rm=0.1:gm=0.03:bm=-0.05,eq=saturation=1.1',
      bw: 'hue=s=0,eq=contrast=1.2:brightness=0.02',
      neon: 'eq=saturation=2:contrast=1.3:brightness=-0.05,colorbalance=rs=0.1:bs=0.15',
      sunset: 'colorbalance=rs=0.2:gs=0.05:bs=-0.15:rm=0.15:gm=0.02:bm=-0.1,eq=saturation=1.2:contrast=1.05',
    };
    return filters[grade] || '';
  }

  /**
   * Get FFmpeg transition filter between two clips
   */
  getTransitionFilter(type, durationMs = 500) {
    const d = durationMs / 1000;
    const transitions = {
      fade: `fade=t=out:d=${d},fade=t=in:d=${d}`,
      'cross dissolve': `xfade=transition=dissolve:duration=${d}`,
      'slide left': `xfade=transition=slideleft:duration=${d}`,
      'slide right': `xfade=transition=slideright:duration=${d}`,
      'slide up': `xfade=transition=slideup:duration=${d}`,
      'zoom in': `xfade=transition=circlecrop:duration=${d}`,
      'zoom out': `xfade=transition=circleopen:duration=${d}`,
      wipe: `xfade=transition=wipeleft:duration=${d}`,
      blur: `xfade=transition=pixelize:duration=${d}`,
    };
    return transitions[type?.toLowerCase()] || '';
  }

  /**
   * Get platform resize parameters
   */
  getResizeParams(platform) {
    const specs = {
      youtube: { width: 1920, height: 1080, aspect: '16:9' },
      tiktok: { width: 1080, height: 1920, aspect: '9:16' },
      'instagram-reel': { width: 1080, height: 1920, aspect: '9:16' },
      'instagram-feed': { width: 1080, height: 1080, aspect: '1:1' },
      twitter: { width: 1920, height: 1080, aspect: '16:9' },
      linkedin: { width: 1920, height: 1080, aspect: '16:9' },
    };
    return specs[platform] || specs.youtube;
  }

  /**
   * Generate subtitle SRT from script scenes
   */
  generateSRT(scenes) {
    let srt = '';
    let startTime = 0;

    scenes.forEach((scene, i) => {
      const durationSec = typeof scene.duration === 'number'
        ? scene.duration
        : scene.duration?.includes(':')
          ? scene.duration.split(':').reduce((total, part) => total * 60 + parseInt(part || '0', 10), 0)
          : parseInt(scene.duration || '6', 10);

      // Split narration into chunks (~15 words each)
      const words = (scene.narration || scene.name || `Scene ${i + 1}`).split(' ');
      const chunkSize = 12;
      const chunks = [];
      for (let j = 0; j < words.length; j += chunkSize) {
        chunks.push(words.slice(j, j + chunkSize).join(' '));
      }

      const chunkDuration = durationSec / chunks.length;

      chunks.forEach((chunk, k) => {
        const num = srt.split('\n\n').filter(Boolean).length + 1;
        const start = this.formatSRTTime(startTime + k * chunkDuration);
        const end = this.formatSRTTime(startTime + (k + 1) * chunkDuration);
        srt += `${num}\n${start} --> ${end}\n${chunk}\n\n`;
      });

      startTime += durationSec;
    });

    return srt;
  }

  /**
   * Format seconds to SRT timestamp
   */
  formatSRTTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    const ms = Math.round((seconds % 1) * 1000);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')},${ms.toString().padStart(3, '0')}`;
  }

  async updateJob(jobId, updates) {
    try {
      await VideoJob.findByIdAndUpdate(jobId, { $set: updates });
    } catch (err) {
      console.error('Failed to update job status:', err.message);
    }
  }

  async getJob(jobId) {
    return await VideoJob.findById(jobId);
  }

  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export default new FFmpegService();
