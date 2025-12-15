'use client';
import useProtected from '../../../lib/protected-route';
import { useState } from 'react';
import { addUser } from '../../../services/user.service';
import { useRouter } from 'next/navigation';

export default function CreateUser() {
  useProtected();
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
  });

  async function submit(e) {
    e.preventDefault();
    const res = await addUser(form).catch(err => err?.response?.data || { success: false });
    if (res?.success) {
      router.push('/users');
    } else {
      alert(res?.error || 'Failed');
    }
  }

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-lg bg-white p-4 sm:p-6 rounded shadow">

        <h1 className="text-xl sm:text-2xl font-semibold mb-4">
          Create User
        </h1>

        <form onSubmit={submit} className="space-y-4">
          <input
            required
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="Name"
            className="w-full p-2 sm:p-3 border rounded"
          />

          <input
            required
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
            className="w-full p-2 sm:p-3 border rounded"
          />

          <input
            required
            type="password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            placeholder="Password"
            className="w-full p-2 sm:p-3 border rounded"
          />

       
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={form.role}
              onChange={e => setForm({ ...form, role: e.target.value })}
              className="w-full sm:w-1/2 p-2 sm:p-3 border rounded"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button
              type="submit"
              className="w-full sm:w-1/2 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
            >
              Create
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
