    // src/lib/protected-route.js
'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function useProtected() {
  const router = useRouter();
  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) router.push('/');
  }, [router]);
}
