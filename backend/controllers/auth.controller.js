import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

const JWT_SECRET = process.env.JWT_SECRET||'mysecreatkey';
if (!JWT_SECRET) throw new Error('JWT_SECRET not set in env');

export const register = async (req, res) => {
  try {
    const { name, email, password,role } = req.body;
    console.log(req.body.role);
    if (!name || !email || !password) return res.status(400).json({ success:false, error: 'Missing fields' });

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ success:false, error: 'Email already used' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: email.toLowerCase(), passwordHash, role:role });
    return res.status(201).json({ success:true, data: { uid: user._id, name: user.name, email: user.email, role:user.role }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success:false, error: 'Missing fields' });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ success:false, error: 'Invalid credentials' });
    if (!user.isActive) return res.status(403).json({ success:false, error: 'Account inactive' });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(401).json({ success:false, error: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
    return res.json({ success:true, data: { token, uid: user._id, role: user.role, name: user.name }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

export const logout = (req, res) => {
  try {
    return res.json({ success: true, message: 'Logged out successfully' });
  } catch (err) {
    console.error('logout error', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

