'use client';
import useProtected from '../../../lib/protected-route';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getTask, updateTask } from '../../../services/task.service';
import api from '../../../lib/axios';

export default function TaskDetail() {
  useProtected();
  const params = useParams(); const router = useRouter();
  const tid = params.tid;
  const [task, setTask] = useState(null);

  useEffect(()=>{
    (async()=> {
      const res = await getTask(tid).catch(()=>null);
      console.log("Fetched task:", res?.data || res);
      setTask(res?.data || res);
    })();
  },[tid]);

  if (!task) return <div>Loading...</div>;

  async function save() {
    await updateTask(tid, { title: task.title, description: task.description, assignedTo: task.assignedTo?._id || null, status: task.status }).catch(()=>null);
    alert('Saved');
    const res = await getTask(tid).catch(()=>null); setTask(res?.data || res);
  }

  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData(); fd.append('file', file);
    await api.post(`/user/attachfile/${tid}`, fd, { headers: { 'Content-Type': 'multipart/form-data' }});
    const res = await getTask(tid).catch(()=>null); setTask(res?.data || res);
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Task Details</h1>
      <div className="bg-white p-4 rounded shadow space-y-3 max-w-2xl">
        <input className="w-full p-2 border rounded" value={task.title} onChange={e=>setTask({...task, title: e.target.value})} />
        <textarea className="w-full p-2 border rounded" value={task.description} onChange={e=>setTask({...task, description: e.target.value})} />
        <div className="flex gap-2 items-center">
          <select value={task.status} onChange={e=>setTask({...task, status: e.target.value})} className="p-2 border rounded">
            <option value="todo">Todo</option>
            <option value="inprogress">In Progress</option>
            <option value="testing">Testing</option>
            <option value="done">Done</option>
          </select>
          <button onClick={save} className="bg-indigo-600 text-white px-3 py-2 rounded">Save</button>
          <input onChange={upload} type="file" />
        </div>

        <div>
          <h3 className="font-medium">Comments</h3>
          <div className="space-y-2 mt-2">
            {(task.comments || []).map(c => (
              <div key={c._id} className="p-2 bg-gray-50 rounded">
                <div className="text-sm text-gray-700">{c.text}</div>
                <div className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
