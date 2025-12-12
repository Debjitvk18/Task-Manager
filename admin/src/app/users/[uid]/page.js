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

  // Fetch single user
  useEffect(() => {
    (async () => {
      const res = await api.get(`/admin/users/${uid}`).catch((err) => {
        console.log("Error fetching user:", err);
        return null;
      });

      console.log("Fetched user:", res?.data);

      setUser(res?.data?.data || null);
    })();
  }, [uid]);

  // Save user
  async function save(e) {
    e.preventDefault();

    const res = await api
      .patch(`/admin/edituser/${uid}`, user)
      .catch((err) => {
        console.log("Update error:", err);
        return null;
      });

    console.log("Update response:", res?.data);

    if (res?.data?.success) {
      alert("User Updated Successfully!");
      router.push('/users');
    } else {
      alert("Failed to update user");
    }
  }

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Edit User</h1>

      <form onSubmit={save} className="space-y-4 max-w-md">
        <input
          className="w-full p-2 border rounded"
          value={user.name || ""}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
          placeholder="Name"
        />

        <input
          className="w-full p-2 border rounded"
          value={user.email || ""}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="Email"
        />

        <select
          className="w-full p-2 border rounded"
          value={user.role || "user"}
          onChange={(e) => setUser({ ...user, role: e.target.value })}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <select
          className="w-full p-2 border rounded"
          value={user.isActive ? "true" : "false"}
          onChange={(e) =>
            setUser({ ...user, isActive: e.target.value === "true" })
          }
        >
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>

        <button className="bg-indigo-600 text-white px-4 py-2 rounded" type="submit">
          Save
        </button>
      </form>
    </div>
  );
}
