'use client';

import React, { useState, useEffect } from 'react';
import useProtected from '../lib/protected-route';
import api from '../lib/axios';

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
    <header className="bg-white h-20 flex items-center gap-3 px-4 sm:px-6 border-b shadow">

    
      <button
        className="md:hidden text-2xl"
        onClick={() => setOpen(true)}
      >
        ☰
      </button>

      <h1 className="text-lg sm:text-xl font-semibold">
        Task Manager
      </h1>

      <div className="ml-auto text-sm sm:text-base text-gray-700 truncate">
        Welcome, {user?.name || 'Guest'}!
      </div>

    </header>
  );
}
