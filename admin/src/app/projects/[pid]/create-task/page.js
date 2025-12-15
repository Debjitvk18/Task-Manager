'use client';

import useProtected from '../../../../lib/protected-route';
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { createTask } from '../../../../services/task.service';
import { listUsers } from '../../../../services/user.service';

export default function CreateTaskPage() {
  useProtected();
  const router = useRouter();
  const { pid } = useParams();

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    pId: pid,
    assignedTo: '',
  });

  useEffect(() => {
    (async () => {
      const res = await listUsers().catch(() => null);
      setUsers(res?.data?.users || res?.data || []);
    })();
  }, []);

  async function submit(e) {
    e.preventDefault();
    const res = await createTask(form).catch(err => err?.response?.data);
    if (res?.success) {
      alert('Task created successfully!');
      router.push(`/projects/${pid}`);
    } else {
      alert(res?.error || 'Failed to create task');
    }
  }

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-lg bg-white p-4 sm:p-6 rounded shadow">

        <h1 className="text-xl sm:text-2xl font-semibold mb-4">
          Create Task
        </h1>

        <form onSubmit={submit} className="space-y-4">

          <input
            className="w-full p-2 sm:p-3 border rounded"
            placeholder="Task Title"
            value={form.title}
            onChange={e =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <textarea
            className="w-full p-2 sm:p-3 border rounded resize-none"
            placeholder="Task Description"
            rows={4}
            value={form.description}
            onChange={e =>
              setForm({ ...form, description: e.target.value })
            }
          />

         
          <select
            className="w-full p-2 sm:p-3 border rounded"
            value={form.assignedTo}
            onChange={e =>
              setForm({ ...form, assignedTo: e.target.value })
            }
          >
            <option value="">Select Assignee</option>
            {users.map(u => (
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
          >
            Create Task
          </button>

        </form>

      </div>
    </div>
  );
}
