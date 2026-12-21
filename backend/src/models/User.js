import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  // Each signup gets its own workspace; records are only visible inside it
  workspace: { type: mongoose.Schema.Types.ObjectId, default: () => new mongoose.Types.ObjectId() },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
}, { timestamps: true });
export default mongoose.model('User', schema);
