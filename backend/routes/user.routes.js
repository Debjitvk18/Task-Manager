import express from 'express';
import auth from '../middleware/auth.middleware.js';
import { updateProfile, viewTasks, changeStatus, commentTask, attachFile,viewProfile } from '../controllers/user.controller.js';
import upload from '../middleware/upload.middleware.js';

const router = express.Router();

router.use(auth);
router.get('/profile', viewProfile);
router.patch('/updateprofile', upload.single('file'), updateProfile); // profile pic optional
router.get('/viewtask', viewTasks);
router.patch('/changestatus/:tid', changeStatus);
router.post('/commenttask/:tid', commentTask);
router.post('/attachfile/:tid', upload.single('file'), attachFile);

export default router;
