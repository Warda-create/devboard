"use client";

import { Task, TaskStatus } from "@/types/task";
import TaskCard from "./TaskCard";

interface Props {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onDragStart: (id: string) => void;
  onDropTask: (status: TaskStatus) => void;
  onDelete: (id: string) => void;
}

export default function TaskColumn({
  title,
  status,
  tasks,
  onDragStart,
  onDropTask,
  onDelete,
}: Props) {
  return (
    <div
      className="bg-white border border-slate-200 rounded-xl p-3 min-h-[500px]"
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDropTask(status)}
    >
      <h3 className="font-semibold text-slate-900 mb-3">
        {title}
      </h3>

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDragStart={onDragStart}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}