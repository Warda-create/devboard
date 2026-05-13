"use client";

import Link from "next/link";

import { Project } from "@/types";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

import { timeAgo } from "@/utils/formatDate";

interface Props {
  project: Project;
  onDelete?: (id: string) => void;
  loading?: boolean;
}

export default function ProjectCard({
  project,
  onDelete,
  loading,
}: Props) {
  const totalTasks = project.taskCount || 0;

  const completedTasks =
    project.completedTaskCount || 0;

  const progress =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks / totalTasks) * 100
        );

  return (
    <Card
      hover
      className="flex flex-col gap-5 border border-blue-100"
    >
      {/* HEADER */}
      <div className="flex items-start justify-between gap-3">

        <div className="flex items-center gap-3 min-w-0">

          <div
            className="h-4 w-4 rounded-full flex-shrink-0"
            style={{
              backgroundColor: project.color,
            }}
          />

          <div className="min-w-0">
            <h3 className="font-semibold text-slate-900 truncate">
              {project.name}
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              {totalTasks} tasks
            </p>
          </div>
        </div>

        <Badge variant={project.status}>
          {project.status}
        </Badge>
      </div>

      {/* DESCRIPTION */}
      <p className="text-sm text-slate-500 line-clamp-2 min-h-[40px]">
        {project.description ||
          "No description provided."}
      </p>

      {/* PROGRESS */}
      <div className="space-y-2">

        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">
            Progress
          </span>

          <span className="font-semibold text-slate-700">
            {progress}%
          </span>
        </div>

        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              backgroundColor: project.color,
            }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            {completedTasks} completed
          </span>

          <span>
            {Math.max(
              totalTasks - completedTasks,
              0
            )} remaining
          </span>
        </div>
      </div>

      {/* FOOTER */}
      <div className="flex items-center justify-between pt-2 mt-auto">

        <span className="text-xs text-slate-400">
          {timeAgo(project.updatedAt)}
        </span>

        <div className="flex gap-2">

          <Button
            size="sm"
            variant="danger"
            loading={loading}
            onClick={() =>
              onDelete?.(project.id)
            }
          >
            Delete
          </Button>

          <Link href={`/projects/${project.id}`}>
            <Button
              size="sm"
              variant="secondary"
            >
              Open →
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}