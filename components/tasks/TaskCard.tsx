"use client";

import { Task } from "@/types/task";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface Props {
  task: Task;
  onDragStart?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function TaskCard({
  task,
  onDragStart,
  onDelete,
}: Props) {
  return (
    <div
      draggable
      onDragStart={() => onDragStart?.(task.id)}
      className="cursor-grab active:cursor-grabbing"
    >
      <Card hover className="space-y-2">

        {/* TOP ROW */}
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-slate-900">
            {task.title}
          </p>

          <button
            onClick={() => onDelete?.(task.id)}
            className="text-xs text-red-500 hover:text-red-600"
          >
            Delete
          </button>
        </div>

        {/* DESCRIPTION */}
        {task.description && (
          <p className="text-xs text-slate-500 line-clamp-2">
            {task.description}
          </p>
        )}

        {/* FOOTER */}
        <div className="flex items-center justify-between pt-2">
          <Badge variant={task.priority}>
            {task.priority}
          </Badge>

          <span className="text-[10px] text-slate-500 uppercase font-semibold">
            {task.status}
          </span>
        </div>

      </Card>
    </div>
  );
}