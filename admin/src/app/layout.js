'use client';
import './globals.css';
import Sidebar from '../components/sidebar';
import Navbar from '../components/navbar';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="p-6 overflow-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
