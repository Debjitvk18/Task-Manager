// src/routes/task.routes.js
import express from 'express';
import auth from '../middleware/auth.middleware.js';
import { createTask, getTask, updateTask, removeTask } from '../controllers/task.controller.js';
import { isAdmin } from '../middleware/role.middleware.js';

const router = express.Router();

router.use(auth);

// Admin create/update/delete tasks
router.post('/', isAdmin, createTask);
router.get('/:tid', getTask);
router.patch('/:tid', isAdmin, updateTask);
router.delete('/:tid', isAdmin, removeTask);

export default router;
