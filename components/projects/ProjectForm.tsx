"use client";

import { useState } from "react";
import { PROJECT_COLORS } from "@/utils/constants";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { CreateProjectInput, ProjectStatus } from "@/types";

interface Props {
  onSubmit: (data: CreateProjectInput) => void;
  loading?: boolean;
}

export default function ProjectForm({ onSubmit, loading }: Props) {
  const [form, setForm] = useState<CreateProjectInput>({
    name: "",
    description: "",
    status: "active",
    color: PROJECT_COLORS[0],
  });

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    onSubmit(form);
  };

  return (
    <div className="space-y-4">

      <Input
        label="Project Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="e.g. E-commerce App"
      />

      <div>
        <label className="text-sm font-medium text-slate-900">Description</label>
        <textarea
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
          rows={3}
          className="w-full mt-2 bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-colors"
          placeholder="Project details..."
        />
      </div>

      {/* Color picker */}
      <div>
        <p className="text-sm font-medium text-slate-900 mb-3">Color</p>
        <div className="flex gap-3 flex-wrap">
          {PROJECT_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setForm({ ...form, color })}
              className={`h-8 w-8 rounded-full transition ${
                form.color === color
                  ? "ring-2 ring-blue-500 scale-110 ring-offset-2"
                  : "opacity-60 hover:opacity-100"
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Status */}
      <div>
        <label className="text-sm font-medium text-slate-900">Status</label>
        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value as ProjectStatus })
          }
          className="w-full mt-2 bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-colors cursor-pointer"
        >
          <option value="active">Active</option>
          <option value="paused">Paused</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <Button onClick={handleSubmit} loading={loading} fullWidth>
        Create Project
      </Button>
    </div>
  );
}