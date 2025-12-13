'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import useProtected from '../../../lib/protected-route';
import { getProject } from '../../../services/project.service';

export default function ProjectDetailsPage() {
  useProtected();
  const router = useRouter();
 
  const { id } = useParams();
  const pid = id;
  console.log("Project ID from params:", pid);

  const [project, setProject] = useState(null);
  const [taskCount, setTaskCount] = useState(0);
  const [loading, setLoading] = useState(true);

  async function loadProject() {
    try {
   
      const data = await getProject(pid);
      console.log("response:", data);

     
      if (!data) return;
      if (data.project) {
        setProject(data.project);
        setTaskCount(data.taskCount || 0);
      } else {
        setProject(data);
        setTaskCount(data.taskCount || 0);
      }
    } catch (err) {
      console.error('Failed to load project', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (pid) loadProject();
  }, [pid]);
console.log("Rendering project:", project);
  if (loading) return <div>Loading project...</div>;
  if (!project) return <div>Project not found</div>;

  return (
    <div className="max-w-4xl">
    
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold">{project?.title}</h1>
        <button
          onClick={() => router.push('/projects')}
          className="text-sm text-indigo-600 hover:underline"
        >
          ← Back to Projects
        </button>
      </div>

     
      <div className="bg-white p-6 rounded shadow space-y-4">
        <div>
          <h2 className="font-semibold text-lg">Description</h2>
          <p className="text-gray-600">{project.description}</p>
        </div>

        <div>
          <h2 className="font-semibold text-lg">Assigned Users</h2>
          {project.assignedUsers?.length ? (
            <ul className="list-disc list-inside text-gray-700">
              {project.assignedUsers.map(user => (
                <li key={user._id}>
                  {user.name}
                  <span className="text-sm text-gray-400">
                    {' '}({user.email})
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No users assigned</p>
          )}
        </div>

        <div>
          <h2 className="font-semibold text-lg">Task Summary</h2>
          <p className="text-gray-700">
            Total Tasks: <strong>{taskCount}</strong>
          </p>
        </div>

        <div className="text-sm text-gray-400">
          Created on:{' '}
          {new Date(project.createdAt).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}
