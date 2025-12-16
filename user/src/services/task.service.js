import api from '../lib/axios';

export async function getUserTasks() {
  const res = await api.get('/user/viewtask');
  return res.data.data.tasks || res.data.data || res.data;
}

export async function updateTaskStatus(tid, status) {
  return api.patch(`/user/changestatus/${tid}`, { status });
}

export async function getTask(tid) {
  const res = await api.get(`/tasks/${tid}`);
  console.log('Task data:', res.data);
  return res.data.data;
}

export async function addComment(tid, text) {
  return api.post(`/user/commenttask/${tid}`, { text });
}

export async function uploadFile(tid, file) {
  const fd = new FormData();
  console.log('Uploading file:', file);
  fd.append('file', file);
  // Let the browser/axios set the correct multipart boundary header
  return api.post(`/user/attachfile/${tid}`, fd);
}
