import api from '../lib/axios';

export const listUsers = (params) => api.get('/admin/users', { params }).then(r=>r.data);
export const addUser = (body) => api.post('/admin/adduser', body).then(r=>r.data);
export const editUser = (uid) => api.patch(`/admin/edituser/${uid}`).then(r=>r.data);
export const deleteUser = (uid) => api.delete(`/admin/deleteuser/${uid}`).then(r=>r.data);
export const activateUser = (uid) => api.patch(`/admin/activateac/${uid}`).then(r=>r.data);
export const deactivateUser = (uid) => api.patch(`/admin/deactivateac/${uid}`).then(r=>r.data);
export const getUser = (uid) => api.get(`/admin/users/${uid}`).then(r=>r.data);
