import User from '../models/user.model.js';
import Project from '../models/project.model.js';
import Task from '../models/task.model.js';
import bcrypt from 'bcrypt';

// Add user
export const addUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success:false, error: 'Missing fields' });

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ success:false, error: 'Email already used' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: email.toLowerCase(), passwordHash, role: role || 'user' });
    res.status(201).json({ success:true, data: user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

export const listUsers = async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });  
    res.json({ success:true, data: users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};
export const editUser = async (req, res) => {
  try {
    const { uid } = req.params;
    const update = req.body;
    if (update.password) {
      update.passwordHash = await bcrypt.hash(update.password, 10);
      delete update.password;
    }
    const user = await User.findByIdAndUpdate(uid, update, { new: true }).select('-passwordHash');
    res.json({ success:true, data: user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Delete user
export const deleteUser = async (req, res) => {
  try {
    const { uid } = req.params;
    await User.findByIdAndDelete(uid);
    // Optionally remove tasks assigned to user or set assignedTo = null
    await Task.updateMany({ assignedTo: uid }, { $unset: { assignedTo: "" }});
    res.json({ success:true, data: 'User deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

export const activateAccount = async (req, res) => {
  try {
    const { uid } = req.params;
    await User.findByIdAndUpdate(uid, { isActive: true });
    res.json({ success:true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

export const deactivateAccount = async (req, res) => {
  try {
    const { uid } = req.params;
    await User.findByIdAndUpdate(uid, { isActive: false });
    res.json({ success:true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Update task status (admin)
export const updateTaskStatus = async (req, res) => {
  try {
    const { tid } = req.params;
    const { status } = req.body;
    if (!['todo','inprogress','testing','done'].includes(status)) {
      return res.status(400).json({ success:false, error: 'Invalid status' });
    }
    const task = await Task.findByIdAndUpdate(tid, { status }, { new: true });
    res.json({ success:true, data: task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Create project
export const createProject = async (req, res) => {
  try {
    const { title, description, assignedUsers } = req.body;
    if (!title) return res.status(400).json({ success:false, error: 'Title required' });
    // owner is admin (req.user.id)
    const project = await Project.create({ title, description, owner: req.user.id, assignedUsers: assignedUsers || [] });
    res.status(201).json({ success:true, data: project });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Delete project (and its tasks)
export const deleteProject = async (req, res) => {
  try {
    const { pid } = req.params;
    await Task.deleteMany({ pId: pid });
    await Project.findByIdAndDelete(pid);
    res.json({ success:true, data: 'Project and its tasks deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Filter & monitor tasks
export const listTasks = async (req, res) => {
  try {
    const { status, assignedTo, pId, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (assignedTo) filter.assignedTo = assignedTo;
    if (pId) filter.pId = pId;

    const skip = (page - 1) * limit;
    const tasks = await Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('assignedTo', 'name email').populate('pId', 'title');
    const total = await Task.countDocuments(filter);
    res.json({ success:true, data: { tasks, meta: { page: Number(page), limit: Number(limit), total } }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};
export const createTask = async (req, res) => {
  try {
    const { title, description, pId, assignedTo } = req.body;

    // basic validation
    if (!title || !pId) {
      return res.status(400).json({ success: false, error: 'title and pId are required' });
    }

    // check project exists
    const project = await Project.findById(pId);
    if (!project) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }

    // if assignedTo provided, verify user exists
    if (assignedTo) {
      const user = await User.findById(assignedTo);
      if (!user) {
        return res.status(404).json({ success: false, error: 'Assigned user not found' });
      }
    }

    // create task (status defaults to 'todo')
    const task = await Task.create({
      title,
      description: description || '',
      pId,
      assignedTo: assignedTo || null,
      status: 'todo'
    });

    // populate a little for the response
    const populated = await Task.findById(task._id)
      .populate('assignedTo', 'name email')
      .populate('pId', 'title');

    return res.status(201).json({ success: true, data: populated });
  } catch (err) {
    console.error('createTask error', err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

// Edit task (admin)
export const editTask = async (req, res) => {
  try {
    const { tid } = req.params;
    const update = req.body;
    if (update.status && !['todo','inprogress','testing','done'].includes(update.status)) {
      return res.status(400).json({ success:false, error: 'Invalid status' });
    }
    const task = await Task.findByIdAndUpdate(tid, update, { new: true });
    res.json({ success:true, data: task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};

// Delete task (admin)
export const deleteTask = async (req, res) => {
  try {
    const { tid } = req.params;
    await Task.findByIdAndDelete(tid);
    res.json({ success:true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, error: 'Server error' });
  }
};
