"use client";

import { Button } from "@/components/ui/Button";

interface Props {
  title: string;
  subtitle?: string;
  onCreate?: () => void;
}

export default function ProjectHeader({
  title,
  subtitle,
  onCreate,
}: Props) {
  return (
    <div className="flex items-center justify-between mb-6">

      {/* Left */}
      <div>
        <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
        {subtitle && (
          <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
        )}
      </div>

      {/* Right */}
      {onCreate && (
        <Button onClick={onCreate}>
          + New Project
        </Button>
      )}
    </div>
  );
}