'use client';
import useProtected from '../../lib/protected-route';
import { useEffect, useState } from 'react';
import { listProjects, deleteProject } from '../../services/project.service';
import Link from 'next/link';
import Table from '../../components/table';
const name = typeof window !== 'undefined' ? localStorage.getItem('name') : null;
export default function ProjectsPage() {
  useProtected();
  const [projects, setProjects] = useState([]);

  useEffect(()=> {
    (async()=> {
      const res = await listProjects().catch(()=>null);
      const data = res?.data || res;
      setProjects(data || []);
    })();
  }, []);

  const cols = [
    { key: 'title', title: 'Title' },
    { key: 'description', title: 'Description' },
    { key: 'owner', title: 'Owner', render: r=>r.owner ? name : name },
    { key: 'actions', title: 'Actions', render: r => (<div className="flex gap-2"><Link href={`/projects/${r._id}`} className="text-indigo-600">View</Link>
    <button onClick={async()=>{ if(confirm('Delete project?')){ await deleteProject(r._id); setProjects(ps=>ps.filter(x=>x._id!==r._id)); }}} className="text-red-600">Delete</button></div>)}
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Projects</h1>
        <Link href="/projects/create" className="bg-indigo-600 text-white px-3 py-2 rounded">Create Project</Link>
      </div>
      <Table columns={cols} rows={projects} />
    </div>
  );
}
