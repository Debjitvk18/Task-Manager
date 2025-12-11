// src/routes/project.routes.js
import express from 'express';
import auth from '../middleware/auth.middleware.js';
import { createProject as createProjectAdmin } from '../controllers/admin.controller.js';
import { getProject, listProjects } from '../controllers/project.controller.js';
import { isAdmin } from '../middleware/role.middleware.js';

const router = express.Router();

// Publicly require auth
router.use(auth);

// Admin create project
router.post('/create', isAdmin, createProjectAdmin);

// Get one or list
router.get('/:pid', getProject);
router.get('/', listProjects);

export default router;
