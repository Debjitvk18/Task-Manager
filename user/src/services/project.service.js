import api from '../lib/axios';

export async function listProjects() {
  const res = await api.get('/projects');
  return res.data;
}
export async function getProject(pid) {
  const res = await api.get(`/projects/${pid}`);
  console.log("getProject response data:", res.data);
  return res.data.data;
}
