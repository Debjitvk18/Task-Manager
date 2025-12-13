'use client';

import React, { useState, useEffect } from "react";
import useProtected from "@/src/lib/protected-route";
import { DragDropContext } from "react-beautiful-dnd";
import KanbanColumn from "./kanban-column";
import { getUserTasks, updateTaskStatus } from "@/src/services/task.service";

export default function Kanbanboard() {
  useProtected();

  const [todo, setTodo] = useState([]);
  const [inProgress, setInProgress] = useState([]);
  const [intesting, setTesting] = useState([]);
  const [done, setDone] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    const tasks = await getUserTasks();

    setTodo(tasks.filter(t => t.status === "todo"));
    setInProgress(tasks.filter(t => t.status === "inprogress"));
    setTesting(tasks.filter(t => t.status === "testing"));
    setDone(tasks.filter(t => t.status === "done"));
  }

  const handleDragEnd = async ({ source, destination, draggableId }) => {
    if (!destination || source.droppableId === destination.droppableId) return;

    const task = findTask(draggableId);
    const srcId = source.droppableId;
    const destId = destination.droppableId;

    // Optimistic UI update — remove from source first
    removeFromSource(srcId, draggableId);

    try {
      // Send change to backend and use returned task to render the new card
      const res = await updateTaskStatus(draggableId, droppableToStatus(destId));
      const updated = res?.data?.data || res?.data || { ...task, status: droppableToStatus(destId) };
      addToDestination(destId, updated);
    } catch (err) {
      // On failure, restore back to source and log error
      console.error('Failed to update task status', err);
      addToDestination(srcId, task);
    }
  };

  function droppableToStatus(id) {
    return {
      "1": "todo",
      "2": "inprogress",
      "3": "testing",
      "4": "done"
    }[id];
  }

  function findTask(id) {
    return [...todo, ...inProgress, ...intesting, ...done]
      .find(t => (t._id || t.id || t.tid) == id);
  }

  function removeFromSource(sourceId, id) {
    const map = {
      "1": setTodo,
      "2": setInProgress,
      "3": setTesting,
      "4": setDone
    };

    map[sourceId](prev => prev.filter(t => (t._id || t.id || t.tid) != id));
  }

  function addToDestination(destId, task) {
    const updatedTask = { ...task, status: droppableToStatus(destId) };

    const map = {
      "1": setTodo,
      "2": setInProgress,
      "3": setTesting,
      "4": setDone
    };

    map[destId](prev => [updatedTask, ...prev]);
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <h2 className="text-2xl text-center font-bold mb-6">PROGRESS BOARD</h2>

      <div className="flex justify-between w-[1300px] mx-auto">
        <KanbanColumn title="TO DO" tasks={todo} id="1" />
        <KanbanColumn title="IN PROGRESS" tasks={inProgress} id="2" />
        <KanbanColumn title="IN REVIEW" tasks={intesting} id="3" />
        <KanbanColumn title="DONE" tasks={done} id="4" />
      </div>
    </DragDropContext>
  );
}
