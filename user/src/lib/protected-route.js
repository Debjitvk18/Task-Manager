'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function useProtected() {
  const router = useRouter();
  useEffect(() => {
    if (!localStorage.getItem('token')) {
      router.push('/login');
    }
  }, []);
}
