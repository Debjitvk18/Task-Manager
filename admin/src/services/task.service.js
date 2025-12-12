import api from '../lib/axios';

export const listTasks = (params) => api.get('/admin/tasks', { params }).then(r=>r.data);
export const createTask = (body) => api.post('/admin/tasks/createtask', body).then(r=>r.data);
export const getTask = (tid) => api.get(`/tasks/${tid}`).then(r=>r.data);
export const updateTask = (tid, body) => api.patch(`/admin/tasks/${tid}`, body).then(r=>r.data);
export const deleteTask = (tid) => api.delete(`/admin/tasks/${tid}`).then(r=>r.data);
