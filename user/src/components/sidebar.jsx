'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const path = usePathname();

  const links = [
    { href: '/dashboard', label: 'Dashboard' },
    {href:'/projects', label:'Projects'},
    { href: '/profile', label: 'Profile' },
    { href: '/logout', label: 'Logout' }

  ];

  return (
    <aside className="w-64 bg-white border-r shadow">
      <div className="p-4 font-bold text-lg">User Panel</div>
      <nav className="space-y-1 p-3">
        {links.map(l => (
          <Link key={l.href} href={l.href}
                className={`block p-2 rounded ${path === l.href ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100'}`}>
            {l.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
