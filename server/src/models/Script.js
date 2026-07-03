import mongoose from 'mongoose';

const SceneSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  duration: { type: String, required: true }, // e.g., "0:15"
  narration: { type: String, required: true },
  visualDescription: { type: String, required: true },
  transition: { type: String },
  music: { type: String }
});

const ScriptSchema = new mongoose.Schema({
  userId: { type: String, default: 'anonymous' },
  title: { type: String, required: true },
  topic: { type: String, required: true },
  contentType: { type: String, required: true },
  targetDuration: { type: Number, required: true }, // in seconds
  tone: { type: String, required: true },
  totalDuration: { type: String, required: true }, // e.g., "3:00"
  scenes: [SceneSchema],
}, { timestamps: true });

export default mongoose.model('Script', ScriptSchema);
