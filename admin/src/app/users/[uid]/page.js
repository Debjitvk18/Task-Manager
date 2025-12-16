'use client';

import useProtected from '../../../lib/protected-route';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import api from '../../../lib/axios';

export default function EditUserPage() {
  useProtected();
  const router = useRouter();
  const { uid } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) return;

    (async () => {
      try {
        const res = await api.get(`/admin/users/`);
        const foundUser = res.data.data.find(
          (u) => u._id === uid
        );

        setUser(foundUser || null);
      } catch (err) {
        console.log('Error fetching user:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, [uid]);

  async function save(e) {
    e.preventDefault();

    try {
      const res = await api.patch(
        `/admin/edituser/${uid}`,
        {
          name: user.name,
          email: user.email,
          role: user.role,
          isActive: user.isActive,
        }
      );

      if (res.data.success) {
        alert('User Updated Successfully!');
        router.push('/users');
      } else {
        alert('Failed to update user');
      }
    } catch (err) {
      console.log('Update error:', err);
      alert('Failed to update user');
    }
  }

  if (loading) return <div className="p-4">Loading...</div>;
  if (!user) return <div className="p-4">User not found</div>;

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-lg bg-white p-4 sm:p-6 rounded shadow">
        <h1 className="text-xl sm:text-2xl font-semibold mb-4">
          Edit User
        </h1>

        <form onSubmit={save} className="space-y-4">
          <input
            className="w-full p-2 sm:p-3 border rounded"
            value={user.name || ''}
            onChange={(e) =>
              setUser({ ...user, name: e.target.value })
            }
            placeholder="Name"
            required
          />

          <input
            className="w-full p-2 sm:p-3 border rounded"
            value={user.email || ''}
            onChange={(e) =>
              setUser({ ...user, email: e.target.value })
            }
            placeholder="Email"
            required
          />

          <select
            className="w-full p-2 sm:p-3 border rounded"
            value={user.role}
            onChange={(e) =>
              setUser({ ...user, role: e.target.value })
            }
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <select
            className="w-full p-2 sm:p-3 border rounded"
            value={user.isActive ? 'true' : 'false'}
            onChange={(e) =>
              setUser({
                ...user,
                isActive: e.target.value === 'true',
              })
            }
          >
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
            >
              Save
            </button>

            <button
              type="button"
              onClick={() => router.push('/users')}
              className="flex-1 border py-2 rounded hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
