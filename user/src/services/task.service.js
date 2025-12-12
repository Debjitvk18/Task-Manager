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
  return res.data.data;
}

export async function addComment(tid, text) {
  return api.post(`/user/commenttask/${tid}`, { text });
}

export async function uploadFile(tid, file) {
  const fd = new FormData();
  fd.append('file', file);
  return api.post(`/user/attachfile/${tid}`, fd, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
}
