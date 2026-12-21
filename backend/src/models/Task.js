import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;
const schema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
  title: { type: String, trim: true, required: [true, 'Title is required'] },
  lead: { type: ObjectId, ref: 'Lead', required: [true, 'Lead is required'] },
  assignedTo: { type: ObjectId, ref: 'User', required: [true, 'Assigned user is required'] },
  dueDate: { type: Date, required: [true, 'Due date is required'] },
  status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
}, { timestamps: true });
export default mongoose.model('Task', schema);
