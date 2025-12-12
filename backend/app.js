import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

import authRoutes from './routes/auth.routes.js';
import adminRoutes from './routes/admin.routes.js';
import userRoutes from './routes/user.routes.js';
import projectRoutes from './routes/project.routes.js';
import taskRoutes from './routes/task.routes.js';

const app = express();


app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001"],   
  credentials: true                  
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/user', userRoutes);
app.use('/projects', projectRoutes);
app.use('/tasks', taskRoutes);

app.get('/', (req, res) => res.json({ success:true, data: 'API running' }));


app.use((err, req, res, next) => {
  console.error('Unhandled error', err);
  res.status(500).json({ success:false, error: 'Server error' });
});

export default app;
