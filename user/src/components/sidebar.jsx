'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar({ open, setOpen }) {
  const path = usePathname();

  const links = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/projects', label: 'Projects' },
    { href: '/profile', label: 'Profile' },
    { href: '/logout', label: 'Logout' },
  ];

  return (
    <>
 
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:static z-40
          w-70 max-md:h-full min-h-screen bg-white border-r shadow
          transform transition-transform duration-300
          ${open ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
        `}
      >
        
        <div className="md:hidden flex justify-end p-4">
          <button
            className="text-xl"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="p-4 font-bold text-lg">
          User Panel
        </div>

        <nav className="space-y-1 p-3">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block p-2 rounded
                ${
                  path === l.href
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'hover:bg-gray-100'
                }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
