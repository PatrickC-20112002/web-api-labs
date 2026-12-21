import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  deadline: Date,
  done: Boolean,
  priority: { type: String, enum: ['Low', 'Medium', 'High'] },
  created_at: Date,
  updated_at: Date
});

export default mongoose.model('Task', taskSchema);