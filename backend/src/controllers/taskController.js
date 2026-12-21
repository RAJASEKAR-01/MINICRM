import Task from '../models/Task.js';
import Lead from '../models/Lead.js';
import User from '../models/User.js';

export async function list(req, res) {
  const activeLeads = await Lead.find({ workspace: req.user.workspace }).distinct('_id');
  const data = await Task.find({ lead: { $in: activeLeads } }).populate('lead assignedTo', 'name').sort('dueDate');
  res.json({ success: true, data });
}

export async function create(req, res) {
  const { title, lead, assignedTo, dueDate, status } = req.body || {};
  const { workspace } = req.user;
  if (lead && !(await Lead.exists({ _id: lead, workspace })))
    return res.status(400).json({ success: false, message: 'Lead not found' });
  if (assignedTo && !(await User.exists({ _id: assignedTo, workspace })))
    return res.status(400).json({ success: false, message: 'Assigned user not found' });
  res.status(201).json({ success: true, data: await Task.create({ title, lead, assignedTo, dueDate, status, workspace }) });
}

export async function updateStatus(req, res) {
  const task = await Task.findOne({ _id: req.params.id, workspace: req.user.workspace });
  if (!task || !(await Lead.findById(task.lead)))
    return res.status(404).json({ success: false, message: 'Task not found' });

  // Authorization: compare with the user from the JWT, never with anything in the body
  if (!task.assignedTo.equals(req.user._id))
    return res.status(403).json({ success: false, message: 'Only the assigned user can update this task' });

  if (!req.body?.status) return res.status(400).json({ success: false, message: 'Status is required' });
  task.status = req.body.status;
  await task.save();
  res.json({ success: true, data: task });
}
