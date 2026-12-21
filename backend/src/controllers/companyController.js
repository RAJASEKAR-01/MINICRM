import Company from '../models/Company.js';
import Lead from '../models/Lead.js';

const notFound = res => res.status(404).json({ success: false, message: 'Company not found' });

export const list = async (req, res) => res.json({ success: true, data: await Company.find({ workspace: req.user.workspace }).sort('name') });

export async function create(req, res) {
  const { name, industry, location } = req.body || {};
  res.status(201).json({ success: true, data: await Company.create({ name, industry, location, workspace: req.user.workspace }) });
}

export async function getOne(req, res) {
  const company = await Company.findOne({ _id: req.params.id, workspace: req.user.workspace });
  company ? res.json({ success: true, data: company }) : notFound(res);
}

export async function leads(req, res) {
  if (!(await Company.exists({ _id: req.params.id, workspace: req.user.workspace }))) return notFound(res);
  const data = await Lead.find({ company: req.params.id, workspace: req.user.workspace }).populate('assignedTo', 'name');
  res.json({ success: true, data });
}
