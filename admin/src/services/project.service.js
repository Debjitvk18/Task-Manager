// src/services/project.service.js
import api from '../lib/axios';

export const listProjects = () => api.get('/projects').then(r=>r.data);
export const createProject = (body) => api.post('/admin/createprj', body).then(r=>r.data);
export const getProject = (pid) => api.get(`/projects/${pid}`).then(r=>r.data);
export const deleteProject = (pid) => api.delete(`/admin/deleteprj/${pid}`).then(r=>r.data);
