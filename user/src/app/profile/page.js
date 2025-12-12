'use client';

import useProtected from '../../lib/protected-route';
import { useEffect, useState } from 'react';
import api from '../../lib/axios';

export default function ProfilePage() {
  useProtected();
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get('/user/profile').then(res => setUser(res.data.data));
  }, []);

  if (!user) return 'Loading...';

  return (
    <div className="max-w-md bg-white p-5 rounded shadow">
      <h1 className="text-2xl font-semibold mb-4">Profile</h1>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
    </div>
  );
}
