"use client";

import { Task, TaskStatus } from "@/types/task";
import TaskColumn from "./TaskColumn";

interface Props {
  tasks: Task[];
  onDragStart: (id: string) => void;
  onDrop: (status: TaskStatus) => void;
  onDelete: (id: string) => void;
}

export default function KanbanBoard({
  tasks,
  onDragStart,
  onDrop,
  onDelete,
}: Props) {
  const columns: TaskStatus[] = ["todo", "in-progress", "done"];

  const titles: Record<TaskStatus, string> = {
    todo: "To Do",
    "in-progress": "In Progress",
    done: "Done",
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {columns.map((status) => (
        <TaskColumn
          key={status}
          title={titles[status]}
          status={status}
          tasks={tasks.filter((t) => t.status === status)}
          onDragStart={onDragStart}
          onDropTask={onDrop}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}