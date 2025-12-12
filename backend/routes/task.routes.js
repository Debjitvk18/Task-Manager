import express from 'express';
import auth from '../middleware/auth.middleware.js';
import { createTask, getTask, updateTask, removeTask,filterTasks } from '../controllers/task.controller.js';
import { isAdmin } from '../middleware/role.middleware.js';

const router = express.Router();

router.use(auth);
router.get('/filter',filterTasks);
// Admin create/update/delete tasks
router.post('/createtask', isAdmin, createTask);
router.get('/:tid', getTask);
router.patch('/:tid', isAdmin, updateTask);
router.delete('/:tid', isAdmin, removeTask);

export default router;
