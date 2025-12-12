'use client';

import { Draggable } from 'react-beautiful-dnd';
import Link from 'next/link';

export default function TaskCard({ task, index }) {
  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided) => (
        <Link href={`/tasks/${task._id}`}>
          <div className="bg-red-100 p-3 mt-3 rounded shadow cursor-pointer"
               ref={provided.innerRef}
               {...provided.draggableProps}
               {...provided.dragHandleProps}>
            <h3 className="font-semibold">{task.title}</h3>
            <p className="text-sm text-gray-500">{task.description}</p>
          </div>
        </Link>
      )}
    </Draggable>
  );
}
