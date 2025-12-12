'use client';

import { Droppable } from 'react-beautiful-dnd';
import TaskCard from './task-card';

export default function KanbanColumn({ column, tasks }) {
  const title = {
    todo: 'Todo',
    inprogress: 'In Progress',
    testing: 'Testing',
    done: 'Done',
  }[column];

  return (
    <div className="bg-gray-200 p-3 rounded-lg">
      <h2 className="font-semibold mb-2">{title}</h2>

      <Droppable droppableId={column}>
        {(provided) => (
          <div ref={provided.innerRef}
               {...provided.droppableProps}
               className="space-y-3 min-h-[300px]">
            {tasks.map((task, index) => (
              <TaskCard key={task._id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
