'use client';

import { useState } from 'react';
import { login } from '../../lib/auth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function submit(e) {
    e.preventDefault();
    const res = await login({ email, password });
    if (res.success) router.push('/dashboard');
    else alert(res.error);
  }

  return (
    <div className="h-screen flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow w-96 space-y-3">
        <h1 className="text-xl font-bold mb-2">Login</h1>

        <input className="p-2 border rounded w-full" placeholder="Email"
          value={email} onChange={e => setEmail(e.target.value)} />

        <input className="p-2 border rounded w-full" placeholder="Password" type="password"
          value={password} onChange={e => setPassword(e.target.value)} />

        <button className="w-full bg-indigo-600 text-white py-2 rounded">Login</button>
      </form>
    </div>
  );
}
