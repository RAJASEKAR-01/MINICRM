import mongoose from 'mongoose';
const text = label => ({ type: String, trim: true, required: [true, `${label} is required`] });
const schema = new mongoose.Schema(
  { workspace: { type: mongoose.Schema.Types.ObjectId, required: true, index: true }, name: text('Company name'), industry: text('Industry'), location: text('Location') },
  { timestamps: true });
export default mongoose.model('Company', schema);
