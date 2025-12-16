'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar({ open, setOpen }) {
  const path = usePathname();

  const nav = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/users', label: 'Users' },
    { href: '/projects', label: 'Projects' },
    { href: '/tasks', label: 'Tasks' },
    { href: '/profile', label: 'Profile' },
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
          w-64 max-md:w-full min-h-screen bg-white border-r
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

        <nav className="p-4 space-y-2">
          {nav.map(n => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block p-2 rounded
                ${
                  path.startsWith(n.href)
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
            >
              {n.label}
            </Link>
          ))}

          <button
            onClick={() => {
              localStorage.removeItem('token');
              window.location.href = '/';
            }}
            className="mt-4 w-full text-left text-sm text-red-600"
          >
            Quick Logout
          </button>
        </nav>
      </aside>
    </>
  );
}
