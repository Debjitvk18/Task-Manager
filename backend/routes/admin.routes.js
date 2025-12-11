import express from 'express';
import { addUser, deleteUser, activateAccount, deactivateAccount, updateTaskStatus, createProject, deleteProject, listTasks, editTask, deleteTask,createTask } from '../controllers/admin.controller.js';
import auth from '../middleware/auth.middleware.js';
import { isAdmin } from '../middleware/role.middleware.js';
import { login } from '../controllers/auth.controller.js';

const router = express.Router();

router.use(auth, isAdmin);

router.post('/tasks', createTask);
router.post('/adduser', addUser);
router.delete('/deleteuser/:uid', deleteUser);
router.patch('/activateac/:uid', activateAccount);
router.patch('/deactivateac/:uid', deactivateAccount);

router.post('/createprj', createProject);
router.delete('/deleteprj/:pid', deleteProject);

router.get('/tasks', listTasks);
router.patch('/updatestaus/:tid', updateTaskStatus); // note: path name kept per your list
router.patch('/tasks/:tid', editTask);
router.delete('/tasks/:tid', deleteTask);

export default router;
