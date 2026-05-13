"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTasks } from "@/hooks/useTasks";
import KanbanBoard from "@/components/tasks/KanbanBoard";
import { TaskStatus } from "@/types/task";

export default function TasksPage() {
  const { user } = useAuth();

  const {
    tasks,
    allTasks,
    changeTaskStatus,
    removeTask,
  } = useTasks({
    ownerId: user?.id,
  });

  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const handleDragStart = (id: string) => {
    setDraggedTaskId(id);
  };

  const handleDrop = async (status: TaskStatus) => {
    if (!draggedTaskId) return;

    await changeTaskStatus(draggedTaskId, status);
    setDraggedTaskId(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    await removeTask(id);
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">

      {/* HEADER (same as Projects) */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">
            Tasks
          </h2>

          <p className="text-slate-500 text-sm mt-1">
            {allTasks.length} task{allTasks.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* BOARD */}
      <KanbanBoard
        tasks={tasks}
        onDragStart={handleDragStart}
        onDrop={handleDrop}
        onDelete={handleDelete}
      />
    </div>
  );
}