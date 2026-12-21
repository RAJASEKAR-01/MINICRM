import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export default async function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);
  } catch { /* invalid or expired token */ }
  if (!req.user) return res.status(401).json({ success: false, message: 'Please log in again' });
  next();
}
