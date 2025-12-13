import api from '../lib/axios';

export async function listProjects() {
  const res = await api.get('/projects');
  return res.data;
}
