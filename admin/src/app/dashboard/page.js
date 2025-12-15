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

  const [meta, setMeta] = useState({
    total: 0,
    todo: 0,
    inprogress: 0,
    testing: 0,
    done: 0,
  });
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    (async () => {
      const t = await listTasks({ page: 1, limit: 41 }).catch(() => null);
      if (t?.data) {
        setTasks(t.data.tasks || []);
        const totals = t.data.tasks.reduce(
          (acc, tk) => {
            acc.total++;
            acc[tk.status] = (acc[tk.status] || 0) + 1;
            return acc;
          },
          { total: 0, todo: 0, inprogress: 0, testing: 0, done: 0 }
        );
        setMeta(totals);
      }

      const u = await listUsers().catch(() => null);
      if (u?.data) setUsers(u.data.users || u.data || []);

      const p = await listProjects().catch(() => null);
      if (p?.data) setProjects(p.data || []);
    })();
  }, []);

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Header */}
      <h1 className="text-xl sm:text-2xl font-semibold">Dashboard</h1>

      {/* Stats */}
      <StatsCards meta={meta} />

      {/* Recent Tasks */}
      <div className="flex flex-col flex-1 min-h-0">
        <h2 className="text-base sm:text-lg font-medium mb-2">
          Recent Tasks
        </h2>

        {/* Scroll Container */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {tasks.slice(0, 6).map((t) => (
            <div
              key={t._id}
              onClick={() => router.push(`/tasks/${t._id}`)}
              className="bg-white p-4 rounded shadow cursor-pointer hover:bg-gray-50 transition"
            >
              <div className="flex justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-semibold truncate">
                    {t.title}
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    {t.pId?.title}
                  </div>
                </div>
                <div className="text-sm capitalize text-gray-600 whitespace-nowrap">
                  {t.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
