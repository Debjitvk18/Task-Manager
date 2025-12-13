'use client';

import useProtected from '../../lib/protected-route';
import { DragDropContext } from 'react-beautiful-dnd';
import { useEffect, useState } from 'react';
import { getUserTasks, updateTaskStatus } from '../../services/task.service';
import KanbanColumn from './components/kanban-column';

export default function Dashboard() {
  useProtected();

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    const res = await getUserTasks();
    setTasks(res);
  }

  const columns = {
    todo: tasks.filter(t => t.status === 'todo'),
    inprogress: tasks.filter(t => t.status === 'inprogress'),
    testing: tasks.filter(t => t.status === 'testing'),
    done: tasks.filter(t => t.status === 'done'),
  };

  async function onDragEnd(result) {
    if (!result.destination) return;

    const tid = result.draggableId;
    const newStatus = result.destination.droppableId;

    await updateTaskStatus(tid, newStatus);
    await loadTasks();
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4 ">My Tasks</h1>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-4 gap-4 ">
          {Object.keys(columns).map(c => (
            <KanbanColumn key={c} column={c} tasks={columns[c]} />
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
