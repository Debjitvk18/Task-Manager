import api from './axios';

export async function login({ email, password }) {
  try {
    const { data } = await api.post('/auth/login', { email, password });
    console.log(data);
    if (data?.success && data.data?.token) {
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('role', data.data.role);
      localStorage.setItem('name', data.data.name);
      return { success: true };
    }
    return { success: false, error: data?.error || 'Login failed' };
  } catch (err) {
    return { success: false, error: err?.response?.data?.error || err.message };
  }
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('name');
}

export function getToken() {
  return typeof window !== 'undefined' ? localStorage.getItem('token') : null;
}
