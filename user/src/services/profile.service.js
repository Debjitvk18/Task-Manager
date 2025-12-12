
import api from '../lib/axios';

export async function getProfile() {
  const res = await api.get('/user/profile');
  return res.data.data;
}
