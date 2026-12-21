import Lead from '../models/Lead.js';
import Task from '../models/Task.js';

export async function stats(req, res) {
  // The browser sends its local date, so "today" is right in any time zone
  const today = new Date(String(req.query.today || new Date().toISOString().slice(0, 10)));
  if (isNaN(today)) return res.status(400).json({ success: false, message: 'Invalid date' });

  const [leads] = await Lead.aggregate([
    { $match: { isDeleted: false, workspace: req.user.workspace } },
    { $group: {
      _id: null,
      total: { $sum: 1 },
      // Rule: there is no "Qualified" status, so "Contacted" counts as qualified
      qualified: { $sum: { $cond: [{ $eq: ['$status', 'Contacted'] }, 1, 0] } },
    } },
  ]);
  const activeLeads = await Lead.find({ workspace: req.user.workspace }).distinct('_id');
  const [tasks] = await Task.aggregate([
    { $match: { lead: { $in: activeLeads } } },
    { $group: {
      _id: null,
      dueToday: { $sum: { $cond: [{ $and: [{ $eq: ['$dueDate', today] }, { $eq: ['$status', 'Pending'] }] }, 1, 0] } },
      completed: { $sum: { $cond: [{ $eq: ['$status', 'Completed'] }, 1, 0] } },
    } },
  ]);
  res.json({ success: true, data: {
    totalLeads: leads?.total || 0, qualifiedLeads: leads?.qualified || 0,
    tasksDueToday: tasks?.dueToday || 0, completedTasks: tasks?.completed || 0,
  } });
}
