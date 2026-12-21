import Lead from '../models/Lead.js';
import User from '../models/User.js';
import Company from '../models/Company.js';

// The assigned user and company must belong to the same workspace
async function badRefs({ assignedTo, company }, workspace) {
  if (assignedTo && !(await User.exists({ _id: assignedTo, workspace }))) return 'Assigned user not found';
  if (company && !(await Company.exists({ _id: company, workspace }))) return 'Company not found';
}

const pick = ({ name, email, phone, status, assignedTo, company } = {}) =>
  ({ name, email, phone, status, assignedTo, company: company === '' ? null : company });
const send = (res, lead, code = 200) => lead
  ? res.status(code).json({ success: true, data: lead })
  : res.status(404).json({ success: false, message: 'Lead not found' });

export async function list(req, res) {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 5, 1), 100);
  const filter = { workspace: req.user.workspace };
  if (req.query.status) filter.status = String(req.query.status);
  if (req.query.search) {
    const safe = String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(safe, 'i');
    filter.$or = [{ name: regex }, { email: regex }];
  }
  const [data, total] = await Promise.all([
    Lead.find(filter).populate('assignedTo company', 'name').sort('-createdAt').skip((page - 1) * limit).limit(limit),
    Lead.countDocuments(filter),
  ]);
  res.json({ success: true, data, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
}

const own = req => ({ _id: req.params.id, workspace: req.user.workspace });

export const getOne = async (req, res) => send(res, await Lead.findOne(own(req)));

export async function create(req, res) {
  const body = pick(req.body);
  const message = await badRefs(body, req.user.workspace);
  if (message) return res.status(400).json({ success: false, message });
  send(res, await Lead.create({ ...body, workspace: req.user.workspace }), 201);
}

const change = async (req, res, body) =>
  send(res, await Lead.findOneAndUpdate(own(req), body, { new: true, runValidators: true }));

export async function update(req, res) {
  const body = pick(req.body);
  const message = await badRefs(body, req.user.workspace);
  if (message) return res.status(400).json({ success: false, message });
  await change(req, res, body);
}

export const updateStatus = (req, res) => change(req, res, { status: req.body?.status });
export const remove = (req, res) => change(req, res, { isDeleted: true });
