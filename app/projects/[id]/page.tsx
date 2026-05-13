"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

import { useProjects } from "@/hooks/useProjects";
import { useTasks } from "@/hooks/useTasks";
import { useAuth } from "@/hooks/useAuth";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";

import { cn } from "@/utils/cn";
import { formatDate } from "@/utils/formatDate";
import { PRIORITY_LABELS } from "@/utils/constants";

import type {
  CreateTaskInput,
  TaskStatus,
} from "@/types/task";

const DEFAULT_TASK: Omit<
  CreateTaskInput,
  "projectId"
> = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
};

const COLUMN_COLORS: Record<
  TaskStatus,
  string
> = {
  todo: "border-t-slate-600",
  "in-progress": "border-t-indigo-500",
  done: "border-t-emerald-500",
};

export default function ProjectDetailPage() {
  const params = useParams();

  const id =
    typeof params.id === "string"
      ? params.id
      : "";

  const {
    user,
    isLoading: authLoading,
  } = useAuth();

  const { projects } = useProjects(
    user?.id ?? null
  );

  const {
    kanbanColumns,
    isLoading,
    addTask,
    changeTaskStatus,
  } = useTasks({
    projectId: id,
    ownerId: user?.id,
  });

  const project = projects.find(
    (p) => p.id === id
  );

  const [modalOpen, setModalOpen] =
    useState(false);

  const [taskForm, setTaskForm] =
    useState(DEFAULT_TASK);

  const [saving, setSaving] =
    useState(false);

  const [draggingId, setDraggingId] =
    useState<string | null>(null);

  const handleCreateTask = async () => {
    if (!taskForm.title.trim()) return;

    setSaving(true);

    try {
      await addTask({
        ...taskForm,
        projectId: id,
      });

      setTaskForm(DEFAULT_TASK);

      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDragStart = (
    taskId: string
  ) => {
    setDraggingId(taskId);
  };

  const handleDrop = async (
    status: TaskStatus
  ) => {
    if (!draggingId) return;

    await changeTaskStatus(
      draggingId,
      status
    );

    setDraggingId(null);
  };

  if (authLoading || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-blue-50 text-slate-700">
        Loading project...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-blue-50 text-slate-700">
        Project not found.
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div
            className="h-5 w-5 rounded-full"
            style={{
              backgroundColor:
                project.color,
            }}
          />

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {project.name}
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Created{" "}
              {formatDate(
                project.createdAt
              )}
            </p>
          </div>
        </div>

        <Button
          onClick={() =>
            setModalOpen(true)
          }
        >
          + Add Task
        </Button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 min-h-[500px]">

        {kanbanColumns.map((column) => (
          <div
            key={column.id}
            className={cn(
              "flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm",
              COLUMN_COLORS[column.id]
            )}
            onDragOver={(e) =>
              e.preventDefault()
            }
            onDrop={() =>
              handleDrop(column.id)
            }
          >

            {/* Column Header */}
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">

              <h3 className="text-sm font-semibold text-slate-900">
                {column.title}
              </h3>

              <span className="text-xs text-slate-500">
                {column.tasks.length}
              </span>
            </div>

            {/* Tasks */}
            <div className="p-3 flex flex-col gap-3">

              {column.tasks.length ===
              0 ? (
                <div className="text-sm text-slate-600 text-center py-6">
                  No tasks
                </div>
              ) : (
                column.tasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() =>
                      handleDragStart(
                        task.id
                      )
                    }
                    className={cn(
                      "cursor-grab",
                      draggingId ===
                        task.id &&
                        "opacity-40"
                    )}
                  >

                    <Card hover>

                      <p className="text-sm font-medium text-slate-900">
                        {task.title}
                      </p>

                      {task.description && (
                        <p className="text-xs text-slate-500 mt-2">
                          {
                            task.description
                          }
                        </p>
                      )}

                      <div className="flex justify-between items-center mt-4">

                        <Badge
                          variant={
                            task.priority
                          }
                        >
                          {
                            PRIORITY_LABELS[
                              task.priority
                            ]
                          }
                        </Badge>

                        <span className="text-xs text-slate-500">
                          {formatDate(
                            task.createdAt
                          )}
                        </span>
                      </div>
                    </Card>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Create Task Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() =>
          setModalOpen(false)
        }
        title="Add Task"
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() =>
                setModalOpen(false)
              }
            >
              Cancel
            </Button>

            <Button
              onClick={
                handleCreateTask
              }
              loading={saving}
            >
              Create Task
            </Button>
          </>
        }
      >

        <div className="space-y-4">

          <Input
            label="Task Title"
            value={taskForm.title}
            onChange={(e) =>
              setTaskForm({
                ...taskForm,
                title:
                  e.target.value,
              })
            }
          />

          <Input
            label="Description"
            value={
              taskForm.description
            }
            onChange={(e) =>
              setTaskForm({
                ...taskForm,
                description:
                  e.target.value,
              })
            }
          />
        </div>
      </Modal>
    </div>
  );
}