import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

const JWT_SECRET = process.env.JWT_SECRET|| 'mysecreatkey';
console.log('JWT_SECRET in auth.middleware.js:', JWT_SECRET);
if (!JWT_SECRET) throw new Error('JWT_SECRET not set');

const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ success:false, error: 'Missing authorization header' });
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ success:false, error: 'Malformed header' });

    const token = parts[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ success:false, error: 'User not found' });
    if (!user.isActive) return res.status(403).json({ success:false, error: 'Account inactive' });

    req.user = { id: user._id.toString(), role: user.role };
    next();
  } catch (err) {
    console.error('Auth error', err);
    return res.status(401).json({ success:false, error: 'Invalid token' });
  }
};

export default auth;
