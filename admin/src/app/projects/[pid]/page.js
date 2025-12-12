'use client';
import useProtected from '../../../lib/protected-route';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getProject } from '../../../services/project.service';
import { listTasks } from '../../../services/task.service';
import Link from 'next/link';

export default function ProjectDetail() {
  useProtected();
  const params = useParams();
  const pid = params.pid;
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(()=> {
    (async()=> {
      const p = await getProject(pid).catch(()=>null);
      setProject(p?.data || p);
      const t = await listTasks({ pId: pid, limit: 100 }).catch(()=>null);
      setTasks(t?.data?.tasks || t?.data || []);
    })();
  }, [pid]);

  if (!project) return <div>Loading...</div>;
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">{project.title}</h1>
        <Link href="/tasks" className="text-indigo-600">All Tasks</Link>
      </div>
      <p className="text-gray-600 mb-4">{project.description}</p>

      <h2 className="text-lg font-medium mb-2">Tasks</h2>
      <div className="space-y-3">
        {tasks.map(t => (
          <div key={t._id} className="bg-white p-3 rounded shadow">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{t.title}</div>
                <div className="text-sm text-gray-500">{t.assignedTo?.name || 'Unassigned'}</div>
              </div>
              <div className="text-sm">{t.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
