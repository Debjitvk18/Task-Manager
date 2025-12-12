import api from './axios';

export async function login({ email, password }) {
  try {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.success) {
      localStorage.setItem('token', res.data.data.token);
      return { success: true };
    }
    return { success: false, error: res.data.error };
  } catch (e) {
    return { success: false, error: 'Login failed' };
  }
}

export function logout() {
  localStorage.removeItem('token');
}
