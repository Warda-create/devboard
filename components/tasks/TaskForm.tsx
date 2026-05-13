"use client";

import { useState } from "react";

import { CreateTaskInput } from "@/types/task";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface Props {
  onCreate: (data: CreateTaskInput) => void;
  onClose?: () => void;
}

export default function TaskForm({
  onCreate,
  onClose,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [status, setStatus] =
    useState<CreateTaskInput["status"]>("todo");

  const [priority, setPriority] =
    useState<CreateTaskInput["priority"]>("medium");

  const handleSubmit = () => {
    if (!title.trim()) return;

    onCreate({
      title,
      description,
      status,
      priority,
      projectId: "",
    });

    setTitle("");
    setDescription("");

    onClose?.();
  };

  return (
    <div className="space-y-5">

      <Input
        label="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task title..."
      />

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-900">
          Description
        </label>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write task details..."
          rows={4}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-900">
            Status
          </label>

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as any)
            }
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-900">
            Priority
          </label>

          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as any)
            }
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">

        <Button
          variant="secondary"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button onClick={handleSubmit}>
          Create Task
        </Button>
      </div>
    </div>
  );
}