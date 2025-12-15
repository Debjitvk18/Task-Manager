'use client';

import './globals.css';
import Navbar from '../components/navbar';
import Sidebar from '../components/sidebar';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function RootLayout({ children }) {
  const path = usePathname();
  const authPages = ['/', '/login', '/register'];
  const hideLayout = authPages.includes(path);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <html lang="en">
      <body className="min-h-screen flex bg-gray-100 overflow-hidden">

       
        {!hideLayout && (
          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
        )}

        
        <div className="flex-1 flex flex-col ">

          
          {!hideLayout && (
            <Navbar open={sidebarOpen} setOpen={setSidebarOpen} />
          )}

\
          <main className="flex-1  p-4 sm:p-6 overflow-y-auto">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}
