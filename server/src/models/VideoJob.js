import mongoose from 'mongoose';

const VideoJobSchema = new mongoose.Schema({
  userId: { type: String, default: 'anonymous' },
  status: { 
    type: String, 
    enum: ['queued', 'gathering_media', 'generating_voiceover', 'assembling_scenes', 'applying_transitions', 'color_grading', 'adding_subtitles', 'adding_watermark', 'encoding', 'completed', 'failed'],
    default: 'queued'
  },
  progress: { type: Number, default: 0 },
  scriptId: { type: mongoose.Schema.Types.ObjectId, ref: 'Script' },
  script: { type: Object }, // Storing full script snapshot for history
  settings: {
    colorGrade: { type: String, default: 'none' },
    transition: { type: String, default: 'Fade' },
    subtitles: { type: Boolean, default: true },
    watermark: { type: Object, default: null }
  },
  outputPath: { type: String, default: null },
  error: { type: String, default: null }
}, { timestamps: true });

export default mongoose.model('VideoJob', VideoJobSchema);
