import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;
const schema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
  name: { type: String, trim: true, required: [true, 'Name is required'] },
  email: { type: String, trim: true, required: [true, 'Email is required'], match: [/^\S+@\S+\.\S+$/, 'Email is invalid'] },
  phone: { type: String, trim: true, required: [true, 'Phone is required'] },
  status: { type: String, enum: ['New', 'Contacted', 'Lost'], default: 'New' },
  assignedTo: { type: ObjectId, ref: 'User', required: [true, 'Assigned user is required'] },
  company: { type: ObjectId, ref: 'Company', default: null },
  isDeleted: { type: Boolean, default: false },
}, { timestamps: true });

// Every find / count query skips soft deleted leads
schema.pre(/^(find|count|distinct)/, function () { this.where({ isDeleted: false }); });
export default mongoose.model('Lead', schema);
