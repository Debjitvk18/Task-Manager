'use client';
import React from 'react';
import Link from 'next/link';
import {useState,useEffect} from 'react';
import useProtected from '../lib/protected-route';
import api from '../lib/axios';
export default function Navbar() {
  useProtected();
  const [user, setUser] = useState(null);
  useEffect(()=> {
    (async()=> {
      const res = await api.get('/user/profile').catch(()=>null);
      setUser(res?.data?.data || res?.data || null);
    })();
  },[]);
  return (
    <div className="bg-white h-16 flex items-center px-6 border-b shadow">
      <h1 className="text-xl font-semibold">Task Manager</h1>
      <h1 className='ml-auto'>Welcome, {user?.name || 'Guest'}!</h1>
    </div>
  );
}
