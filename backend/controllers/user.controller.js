import User from '../models/user.model.js';
import Task from '../models/task.model.js';
import mongoose from 'mongoose';

// Update profile
export const updateProfile = async (req, res) => {
  try {
    const updates = {};
    if (req.body.name) updates.name = req.body.name;
    if (req.body.phone) updates.phone = req.body.phone;
    // profile pic upload handled by upload middleware + GridFS; here we may store metadata if provided
    if (req.fileMeta) updates.profilePic = req.fileMeta.fileId;

    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true });
    res.json({ success:true, data: user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

export const viewProfile = async (req, res) => {
  try {
    const userId = req.user.id; // Comes from auth middleware

    const user = await User.findById(userId).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({ success: true, data: user });

  } catch (err) {
    console.error('viewProfile error', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// View tasks assigned to current user (for Kanban)
export const viewTasks = async (req, res) => {
  try {
    const { status, pId, page = 1, limit = 50 } = req.query;
    const filter = { assignedTo: req.user.id };
    if (status) filter.status = status;
    if (pId) filter.pId = pId;

    const skip = (page - 1) * limit;
    const tasks = await Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('pId', 'title').populate('assignedTo', 'name');
    res.json({ success:true, data: tasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Change status (only if assigned)
export const changeStatus = async (req, res) => {
  try {
    const { tid } = req.params;
    const { status } = req.body;
    if (!['todo','inprogress','testing','done'].includes(status)) {
      return res.status(400).json({ success:false, error: 'Invalid status' });
    }
    const task = await Task.findById(tid);
    if (!task) return res.status(404).json({ success:false, error: 'Task not found' });
    if (!task.assignedTo || task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ success:false, error: 'Not allowed' });
    }
    task.status = status;
    await task.save();
    await task.populate('assignedTo', 'name');
    res.json({ success:true, data: task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Comment on task (only if assigned)
export const commentTask = async (req, res) => {
  try {
    const { tid } = req.params;
    const { text } = req.body;
    if (!text) return res.status(400).json({ success:false, error: 'Text required' });
    const task = await Task.findById(tid);
    if (!task) return res.status(404).json({ success:false, error: 'Task not found' });
    if (!task.assignedTo || task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ success:false, error: 'Not allowed' });
    }
    task.comments.push({ author: req.user.id, text });
    await task.save();
    res.json({ success:true, data: task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Attach file to task (middleware handles upload to GridFS and sets req.fileMeta)
export const attachFile = async (req, res) => {
  try {
    const { tid } = req.params;
    const task = await Task.findById(tid);
    if (!task) return res.status(404).json({ success:false, error: 'Task not found' });
    if (!task.assignedTo || task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ success:false, error: 'Not allowed' });
    }
    if (!req.fileMeta) return res.status(400).json({ success:false, error: 'File missing' });

    task.attachments.push({
      filename: req.fileMeta.filename,
      contentType: req.fileMeta.contentType,
      fileId: req.fileMeta.fileId
    });
    await task.save();
    res.json({ success:true, data: task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};
