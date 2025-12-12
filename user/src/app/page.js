'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="h-screen flex items-center justify-center flex-col gap-4 bg-gray-200">
      <h1 className="text-3xl font-bold">Welcome</h1>
      <div className="flex gap-4">
        <Link href="/login" className="px-4 py-2 bg-indigo-600 text-white rounded">Login</Link>
        <Link href="/register" className="px-4 py-2 bg-green-600 text-white rounded">Register</Link>
      </div>
    </div>
  );
}
