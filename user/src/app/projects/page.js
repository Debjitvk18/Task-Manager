'use client';

import useProtected from '../../lib/protected-route';
import { useEffect, useState } from 'react';
import { listProjects } from '../../services/project.service';
import { useRouter } from 'next/navigation';

export default function ProjectListPage() {
  useProtected();
  const router = useRouter();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadProjects() {
    const res = await listProjects().catch(() => null);
    console.log(res);
    if (res?.data) {
      setProjects(res.data);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadProjects();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (!projects || projects.length === 0) return <div>No projects found.</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">All Projects</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div
            key={project._id}
            className="bg-white p-4 rounded shadow cursor-pointer hover:bg-gray-100 transition"
            onClick={() => router.push(`/projects/${project._id}`)}
          >
            <h2 className="text-xl font-semibold">{project.title}</h2>
            <p className="text-gray-600 text-sm mt-1">{project.description}</p>
            <p className="text-gray-600 text-sm mt-1">{project.assignedUsers}</p>
            <div className="mt-3 text-sm text-gray-500">
             
              <p><strong>Created:</strong> {new Date(project.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
