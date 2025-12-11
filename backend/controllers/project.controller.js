// src/controllers/project.controller.js
import Project from '../models/project.model.js';
import Task from '../models/task.model.js';

// Get project detail
export const getProject = async (req, res) => {
  try {
    const { pid } = req.params;
    const project = await Project.findById(pid).populate('assignedUsers', 'name email');
    if (!project) return res.status(404).json({ success:false, error: 'Project not found' });
    // count tasks
    const taskCount = await Task.countDocuments({ pId: pid });
    res.json({ success:true, data: { project, taskCount }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Optional: list projects (admin or users see those they're assigned to)
export const listProjects = async (req, res) => {
  try {
    // admin sees all, users see projects where they are assigned
    let filter = {};
    if (req.user.role !== 'admin') filter = { assignedUsers: req.user.id };
    const projects = await Project.find(filter).sort({ createdAt: -1 });
    res.json({ success:true, data: projects });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};
