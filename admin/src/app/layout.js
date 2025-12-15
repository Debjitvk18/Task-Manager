'use client';
import './globals.css';
import Sidebar from '../components/sidebar';
import Navbar from '../components/navbar';
import { useState } from 'react';

export default function RootLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <html lang="en">
      <body className="flex min-h-screen bg-gray-100 overflow-hidden">

       
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      
        <div className="flex-1 flex flex-col w-full">
          <Navbar open={sidebarOpen} setOpen={setSidebarOpen} />
          <main className="flex-1 min-h-0 p-4 sm:p-6 overflow-y-auto">
            {children}
          </main>
        </div>

      </body>
    </html>
  );
}
