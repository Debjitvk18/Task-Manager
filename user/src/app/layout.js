'use client';

import './globals.css';
import Navbar from '../components/navbar';
import Sidebar from '../components/sidebar';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  const path = usePathname();
  const authPages = ['/', '/login', '/register'];

  const hideLayout = authPages.includes(path);

  return (
    <html lang="en">
      <body className="h-screen flex">
        {!hideLayout && <Sidebar />}
        <div className="flex-1 flex flex-col">
          {!hideLayout && <Navbar />}
          <main className="p-6 overflow-y-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
