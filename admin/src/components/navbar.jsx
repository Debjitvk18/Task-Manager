// src/components/navbar.jsx
'use client';
export default function Navbar() {
  const name = typeof window !== 'undefined' ? localStorage.getItem('name') : null;
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <div className="text-lg font-semibold">Asana-Like Admin</div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-600">Hello, {name || 'Admin'}</div>
      </div>
    </header>
  );
}
