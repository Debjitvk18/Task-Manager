
'use client';
import useProtected from '../lib/protected-route';
import api from '../lib/axios';
import { useEffect, useState } from 'react';
export default function Navbar() {
  useProtected();
  const[user,setUser]=useState(null);
   useEffect(()=> {
    (async()=> {
      
      const res = await api.get('/user/profile').catch(()=>null);
      setUser(res?.data?.data || res?.data || null);
      
    })();
  },[]);
  
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <div className="text-lg font-semibold"> Admin Panel</div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-600">Hello, {user?.name || 'Admin'}</div>
      </div>
    </header>
  );
}
