import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const publicUser = u => ({ _id: u._id, name: u.name, email: u.email });

export async function login(req, res) {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password)
    return res.status(400).json({ success: false, message: 'Email and password are required' });

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ success: false, message: 'Invalid email or password' });

  sendToken(res, user);
}

function sendToken(res, user, code = 200) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
  res.status(code).json({ success: true, data: { token, user: publicUser(user) } });
}

export async function register(req, res) {
  const { name, email, password } = req.body || {};
  const fail = (code, message) => res.status(code).json({ success: false, message });
  if (![name, email, password].every(v => typeof v === 'string' && v.trim())) return fail(400, 'Name, email and password are required');
  if (!/^\S+@\S+\.\S+$/.test(email)) return fail(400, 'Email is invalid');
  if (password.length < 8 || Buffer.byteLength(password) > 72) return fail(400, 'Password must be 8 to 72 characters');
  try {
    const user = await User.create({ name: name.trim(), email, password: await bcrypt.hash(password, 10) });
    sendToken(res, user, 201);
  } catch (err) {
    if (err.code === 11000) return fail(409, 'This email is already registered');
    throw err;
  }
}

export const me = (req, res) => res.json({ success: true, data: publicUser(req.user) });
export const listUsers = async (req, res) => res.json({ success: true, data: await User.find({ workspace: req.user.workspace }).select('name email') });
