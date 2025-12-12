// src/app/tasks/page.js
'use client';
import useProtected from '../../lib/protected-route';
import { useEffect, useState } from 'react';
import { listTasks, deleteTask } from '../../services/task.service';
import { listUsers } from '../../services/user.service';
import { listProjects } from '../../services/project.service';
import TaskFilters from '../../components/task-filters';
import Link from 'next/link';
import Table from '../../components/table';

export default function TasksPage() {
  useProtected();
  const [filters, setFilters] = useState({});
  const [data, setData] = useState([]);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(()=> {
    (async()=> {
      const u = await listUsers().catch(()=>null); setUsers(u?.data?.users || u?.data || []);
      const p = await listProjects().catch(()=>null); setProjects(p?.data || p || []);
      await fetch();
    })();
  }, []);

  async function fetch(params = filters) {
    const res = await listTasks(params).catch(()=>null);
    setData(res?.data?.tasks || res?.data || []);
  }

  useEffect(()=> { fetch(); }, [filters]);

  const cols = [
    { key: 'title', title: 'Title' },
    { key: 'pId', title: 'Project', render: r => r.pId?.title },
    { key: 'assignedTo', title: 'Assignee', render: r => r.assignedTo?.name || 'Unassigned' },
    { key: 'status', title: 'Status' },
    { key: 'actions', title: 'Actions', render: r => (<div className="flex gap-2"><Link href={`/tasks/${r._id}`} className="text-indigo-600">View</Link><button onClick={async ()=>{ if(confirm('Delete?')){ await deleteTask(r._id); fetch(); }}} className="text-red-600">Delete</button></div>)}
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Tasks</h1>
        <Link href="/tasks/create" className="bg-indigo-600 text-white px-3 py-2 rounded">Create Task</Link>
      </div>

      <TaskFilters filters={filters} setFilters={setFilters} users={users} projects={projects} />

      <Table columns={cols} rows={data} />
    </div>
  );
}
