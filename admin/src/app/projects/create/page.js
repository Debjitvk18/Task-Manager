'use client';
import useProtected from '../../../lib/protected-route';
import { useState } from 'react';
import { createProject } from '../../../services/project.service';
import { useRouter } from 'next/navigation';

export default function CreateProject() {
  useProtected();
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    description: '',
    assignedUsers: [],
  });

  async function submit(e) {
    e.preventDefault();
    const res = await createProject(form).catch(
      err => err?.response?.data || { success: false }
    );
    if (res?.success) router.push('/projects');
    else alert(res?.error || 'Failed');
  }

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-lg bg-white p-4 sm:p-6 rounded shadow">

        <h1 className="text-xl sm:text-2xl font-semibold mb-4">
          Create Project
        </h1>

        <form onSubmit={submit} className="space-y-4">
          <input
            required
            value={form.title}
            onChange={e =>
              setForm({ ...form, title: e.target.value })
            }
            placeholder="Title"
            className="w-full p-2 sm:p-3 border rounded"
          />

          <textarea
            value={form.description}
            onChange={e =>
              setForm({ ...form, description: e.target.value })
            }
            placeholder="Description"
            rows={4}
            className="w-full p-2 sm:p-3 border rounded resize-none"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
          >
            Create
          </button>
        </form>

      </div>
    </div>
  );
}
