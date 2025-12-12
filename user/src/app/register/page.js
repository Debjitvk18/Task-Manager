'use client';

import { useState } from 'react';
import api from '../../lib/axios';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  async function submit(e) {
    e.preventDefault();
    const res = await api.post('/auth/register', form).catch(err => err.response.data);
    if (res?.success) router.push('/login');
    else alert(res?.error || 'Failed');
  }

  return (
    <div className="h-screen flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow w-96 space-y-3">
        <h1 className="text-xl font-bold mb-2">Register</h1>

        <input className="p-2 border rounded w-full"
               placeholder="Name"
               value={form.name}
               onChange={e => setForm({ ...form, name: e.target.value })} />

        <input className="p-2 border rounded w-full"
               placeholder="Email"
               value={form.email}
               onChange={e => setForm({ ...form, email: e.target.value })} />

        <input className="p-2 border rounded w-full"
               placeholder="Password"
               type="password"
               value={form.password}
               onChange={e => setForm({ ...form, password: e.target.value })} />

        <button className="w-full bg-green-600 text-white py-2 rounded">Register</button>
      </form>
    </div>
  );
}
