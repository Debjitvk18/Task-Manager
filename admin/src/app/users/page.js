'use client';
import useProtected from '../../lib/protected-route';
import { useEffect, useState } from 'react';
import Table from '../../components/table';
import { listUsers, deleteUser } from '../../services/user.service';
import Link from 'next/link';

export default function UsersPage() {
  useProtected();
  const [users, setUsers] = useState([]);

  useEffect(()=>{
    (async()=> {
      const res = await listUsers().catch(()=>null);
      // adapt to your backend shape
      const data = res?.data?.users || res?.data || res;
      setUsers(data || []);
    })();
  },[]);

  const cols = [
    { key: 'name', title: 'Name' },
    { key: 'email', title: 'Email' },
    { key: 'role', title: 'Role' },
    { key: 'isActive', title: 'Active', render: r => r.isActive ? 'Yes' : 'No' },
    { key: 'actions', title: 'Actions', render: r => (<div className="flex gap-2">
      <Link href={`/users/${r._id}`} className="text-indigo-600">Edit</Link>
      <button onClick={async ()=>{ if(confirm('Delete user?')){ await deleteUser(r._id); setUsers(u=>u.filter(x=>x._id!==r._id)); }}} className="text-red-600">Delete</button>
    </div>)}
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Users</h1>
        <Link href="/users/create" className="bg-indigo-600 text-white px-3 py-2 rounded">Add User</Link>
      </div>
      <Table columns={cols} rows={users} />
    </div>
  );
}
