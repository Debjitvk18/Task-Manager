import Task from '../models/task.model.js';
import Project from '../models/project.model.js';
import { buildQuery } from "../utils/buildQuery.js";
// Admin: create task
export const createTask = async (req, res) => {
  try {
    const { title, description, pId, assignedTo } = req.body;
    if (!title || !pId) return res.status(400).json({ success:false, error: 'Missing fields' });

   
    const project = await Project.findById(pId);
    if (!project) return res.status(404).json({ success:false, error: 'Project not found' });

    const task = await Task.create({ title, description: description || '', pId, assignedTo: assignedTo || null, status: 'todo' });
    res.status(201).json({ success:true, data: task });
  } catch (err) {
    console.error(err);
    console.log(err)
    res.status(500).json({ success:false, error: 'Server error' });
  }
};


export const getTask = async (req, res) => {
  try {
    const { tid } = req.params;
    const task = await Task.findById(tid).populate('assignedTo', 'name email').populate('pId', 'title');
    if (!task) return res.status(404).json({ success:false, error: 'Task not found' });
    res.json({ success:true, data: task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Admin: update task
export const updateTask = async (req, res) => {
  try {
    const { tid } = req.params;
    const updates = req.body;
    if (updates.status && !['todo','inprogress','testing','done'].includes(updates.status)) {
      return res.status(400).json({ success:false, error: 'Invalid status' });
    }
    const task = await Task.findByIdAndUpdate(tid, updates, { new: true });
    res.json({ success:true, data: task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Admin: delete task
export const removeTask = async (req, res) => {
  try {
    const { tid } = req.params;
    await Task.findByIdAndDelete(tid);
    res.json({ success:true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

export const filterTasks = async (req, res) => {
  try {

    const allowedFilters = ["status", "assignedTo","pId"];

 
    const mongoQuery = buildQuery(req.query, allowedFilters);

    const tasks = await Task.find(mongoQuery)
      .populate("assignedTo", "name email")
      .populate("pId", "name");

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
