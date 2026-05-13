"use client";

import { TaskFilters as Filters } from "@/types/task";

interface Props {
  filters: Filters;
  onChange: (value: Partial<Filters>) => void;
}

export default function TaskFilters({ filters, onChange }: Props) {
  return (
    <div className="flex flex-col md:flex-row gap-3 mb-4">

      <input
        placeholder="Search tasks..."
        value={filters.search}
        onChange={(e) => onChange({ search: e.target.value })}
        className="flex-1 bg-white border border-slate-200 rounded-lg px-4 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-colors"
      />

      <select
        value={filters.status}
        onChange={(e) => onChange({ status: e.target.value as any })}
        className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-colors cursor-pointer"
      >
        <option value="all">All Status</option>
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => onChange({ priority: e.target.value as any })}
        className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-colors cursor-pointer"
      >
        <option value="all">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </div>
  );
}