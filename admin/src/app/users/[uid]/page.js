'use client';
import useProtected from '../../../lib/protected-route';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import api from '../../../lib/axios';

export default function EditUser() {
  useProtected();
  const router = useRouter();
  const params = useParams();
  const uid = params.uid;
  const [user, setUser] = useState(null);

  useEffect(()=>{
    (async()=>{
      const res = await api.get(`/admin/users/${uid}`).catch(()=>null);
      setUser(res?.data?.data || res?.data || res);
    })();
  },[uid]);

  async function save(e){
    e.preventDefault();
    await api.put(`/admin/users/${uid}`, user).catch(()=>null);
    router.push('/users');
  }

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Edit User</h1>
      <form onSubmit={save} className="space-y-3 max-w-md">
        <input value={user.name||''} onChange={e=>setUser({...user, name:e.target.value})} className="w-full p-2 border rounded" />
        <input value={user.email||''} onChange={e=>setUser({...user, email:e.target.value})} className="w-full p-2 border rounded" />
        <select value={user.role||'user'} onChange={e=>setUser({...user, role:e.target.value})} className="p-2 border rounded">
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <div className="flex gap-2">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
          <button type="button" onClick={async()=>{ await api.delete(`/admin/deleteuser/${uid}`); router.push('/users'); }} className="text-red-600">Delete</button>
        </div>
      </form>
    </div>
  );
}
