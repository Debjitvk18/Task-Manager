'use client';
import useProtected from '../../lib/protected-route';
import api from '../../lib/axios';
import { useEffect, useState } from 'react';

export default function ProfilePage() {
  useProtected();
  const [user, setUser] = useState(null);
  useEffect(()=> {
    (async()=> {
      const res = await api.get('/user/profile').catch(()=>null);
      setUser(res?.data?.data || res?.data || null);
    })();
  },[]);
  if (!user) return <div>Loading...</div>;
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Profile</h1>
      <div className="bg-white p-4 rounded shadow max-w-md">
        <div><strong>Name:</strong> {user.name}</div>
        <div><strong>Email:</strong> {user.email}</div>
        <div><strong>Role:</strong> {user.role}</div>
      </div>
    </div>
  );
}
  