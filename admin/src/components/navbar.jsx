'use client';
import useProtected from '../lib/protected-route';
import api from '../lib/axios';
import { useEffect, useState } from 'react';

export default function Navbar({ open, setOpen }) {
  useProtected();

  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await api.get('/user/profile').catch(() => null);
      setUser(res?.data?.data || res?.data || null);
    })();
  }, []);

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-4 sm:px-6">

      {/* Left: Hamburger + Title */}
      <div className="flex items-center gap-3">
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
        <div className="text-lg font-semibold">Admin Panel</div>
      </div>

      {/* Right */}
      <div className="text-sm text-gray-600">
        Hello, {user?.name || 'Admin'}
      </div>

    </header>
  );
}
