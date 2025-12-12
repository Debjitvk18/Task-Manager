'use client';
import useProtected from '../../../lib/protected-route';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getProject } from '../../../services/project.service';
import { listTasks } from '../../../services/task.service';
import Link from 'next/link';

export default function ProjectDetail() {
  useProtected();
  const { pid } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    (async () => {
      // Get project details
      const resProject = await getProject(pid).catch(() => null);
      setProject(resProject?.data || resProject);
      console.log("Fetched project:", resProject?.data || resProject);

      // Get tasks for THIS project only
      const resTasks = await listTasks({ pId: pid }).catch(() => null);
      setTasks(resTasks?.data?.tasks || []);
    })();
  }, [pid]);
console.log("Rendering project detail with project:", project, "and tasks:", tasks);
  if (!project) return <div>Loading...</div>;

  return (
    <div>
      {/* Title + Create Task Button */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold">{project.title}</h1>

        <Link
          href={`/projects/${pid}/create-task`}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          + Create Task
        </Link>
      </div>

      {/* Project description */}
      <p className="text-gray-600 mb-6">{project.description}</p>

      {/* Tasks section */}
      <h2 className="text-xl font-medium mb-3">Tasks in this Project</h2>

      <div className="space-y-3">
        {tasks.length === 0 ? (
          <div className="text-gray-500">No tasks found for this project.</div>
        ) : (
          tasks.map((task) => (
            <Link
              key={task._id}
              href={`/tasks/${task._id}`}
              className="block bg-white p-4 rounded shadow hover:shadow-md transition"
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">{task.title}</div>
                  <div className="text-sm text-gray-500">
                    Assigned to: {task.assignedTo?.name || 'Unassigned'}
                  </div>
                </div>
                <span className="text-sm bg-gray-100 px-2 py-1 rounded">
                  {task.status}
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
