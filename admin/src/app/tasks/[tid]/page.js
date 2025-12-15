'use client';
import useProtected from '../../../lib/protected-route';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getTask, updateTask } from '../../../services/task.service';
import api from '../../../lib/axios';

export default function TaskDetail() {
  useProtected();
  const params = useParams();
  const router = useRouter();
  const tid = params.tid;

  const [task, setTask] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await getTask(tid).catch(() => null);
      setTask(res?.data || res);
    })();
  }, [tid]);

  if (!task) return <div className="p-4">Loading...</div>;

  async function save() {
    await updateTask(tid, {
      title: task.title,
      description: task.description,
      assignedTo: task.assignedTo?._id || null,
      status: task.status,
    }).catch(() => null);

    alert('Saved');
    const res = await getTask(tid).catch(() => null);
    setTask(res?.data || res);
  }

  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);

    await api.post(`/user/attachfile/${tid}`, fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    const res = await getTask(tid).catch(() => null);
    setTask(res?.data || res);
  }

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-3xl">

        <h1 className="text-xl sm:text-2xl font-semibold mb-4">
          Task Details
        </h1>

        <div className="bg-white p-4 sm:p-6 rounded shadow space-y-4">

          <input
            className="w-full p-2 sm:p-3 border rounded"
            value={task.title}
            onChange={e =>
              setTask({ ...task, title: e.target.value })
            }
          />

          <textarea
            className="w-full p-2 sm:p-3 border rounded resize-none"
            rows={4}
            value={task.description}
            onChange={e =>
              setTask({ ...task, description: e.target.value })
            }
          />

        
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">

            <select
              value={task.status}
              onChange={e =>
                setTask({ ...task, status: e.target.value })
              }
              className="w-full sm:w-auto p-2 sm:p-3 border rounded"
            >
              <option value="todo">Todo</option>
              <option value="inprogress">In Progress</option>
              <option value="testing">Testing</option>
              <option value="done">Done</option>
            </select>

            <button
              onClick={save}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
            >
              Save
            </button>

            <input
              type="file"
              onChange={upload}
              className="text-sm"
            />
          </div>

          
          <div>
            <h3 className="font-medium mb-2">
              Comments
            </h3>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {(task.comments || []).map(c => (
                <div key={c._id} className="p-3 bg-gray-50 rounded">
                  <div className="text-sm text-gray-700">
                    {c.text}
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(c.createdAt).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
