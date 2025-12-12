// src/components/sidebar.jsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const path = usePathname();
  const nav = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/users', label: 'Users' },
    { href: '/projects', label: 'Projects' },
    { href: '/tasks', label: 'Tasks' },
    { href: '/profile', label: 'Profile' },
  ];
  return (
    <aside className="w-64 bg-white border-r">
      <div className="px-6 py-4 border-b">
        <h2 className="font-bold text-lg">Admin Panel</h2>
      </div>
      <nav className="p-4 space-y-2">
        {nav.map(n => (
          <Link key={n.href} href={n.href} className={`block p-2 rounded ${path.startsWith(n.href) ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`}>{n.label}</Link>
        ))}
        <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/'; }} className="mt-4 w-full text-left text-sm text-red-600">Quick Logout</button>
      </nav>
    </aside>
  );
}
