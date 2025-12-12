'use client';
import useProtected from '../../lib/protected-route';
import { useEffect, useState } from 'react';
import { listTasks } from '../../services/task.service';
import { listUsers } from '../../services/user.service';
import { listProjects } from '../../services/project.service';
import StatsCards from './components/stats-cards';
import { useRouter } from 'next/navigation';
export default function DashboardPage() {
  const router = useRouter(); 
  useProtected();
  const [meta, setMeta] = useState({ total:0, todo:0, inprogress:0, testing:0, done:0 });
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(()=> {
    (async () => {
      const t = await listTasks({ page:1, limit:10  }).catch(()=>null);
      if (t?.data) {
        setTasks(t.data.tasks || []);
        const totals = t.data.tasks.reduce((acc, tk) => {
          acc.total++;
          acc[tk.status] = (acc[tk.status]||0) + 1;
          return acc;
        }, { total:0, todo:0, inprogress:0, testing:0, done:0});
        setMeta(totals);
      }
      const u = await listUsers().catch(()=>null);
      if (u?.data) setUsers(u.data.users || u.data || []);
      const p = await listProjects().catch(()=>null);
      if (p?.data) setProjects(p.data || []);
    })();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
      <StatsCards meta={meta} />
      <div className="mt-6">
        <h2 className="text-lg font-medium mb-2">Recent Tasks</h2>
        <div className="grid grid-cols-1 gap-4 ">
          {tasks.slice(0,6).map(t => (
            <div key={t._id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between"  onClick={() => router.push(`/tasks/${t._id}`)}>
                <div>
                  <div className="font-semibold">{t.title}</div>
                  <div className="text-sm text-gray-500">{t.pId?.title}</div>
                </div>
                <div className="text-sm">{t.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
