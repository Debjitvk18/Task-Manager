'use client';
import { useEffect } from 'react';
import { logout } from '../../lib/auth';
import { useRouter } from 'next/navigation';

export default function LogoutPage() {
  const router = useRouter();
  useEffect(()=> {
    logout();
    router.push('/');
  }, [router]);
  return <div className="p-6">Logging out...</div>;
}
