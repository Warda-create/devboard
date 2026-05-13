"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { useAuth } from "@/hooks/useAuth";
import { useProjects } from "@/hooks/useProjects";
import { useTasks } from "@/hooks/useTasks";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

import TaskForm from "@/components/tasks/TaskForm";

import { formatDate, timeAgo } from "@/utils/formatDate";

const FAKE_ACTIVITY = [
  {
    id: "1",
    text: 'Created project "Mobile App Redesign"',
    time: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "2",
    text: 'Completed task "Set up authentication"',
    time: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: "3",
    text: 'Added task "Write API documentation"',
    time: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "4",
    text: "Updated project status to Active",
    time: new Date(Date.now() - 172800000).toISOString(),
  },
];

export default function DashboardPage() {
  const { user, isLoading } = useAuth();

  const router = useRouter();

  const { projects } = useProjects(user?.id ?? null);

  const {
    allTasks,
    addTask,
  } = useTasks({
    ownerId: user?.id,
  });

  const [openTaskModal, setOpenTaskModal] =
    useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="text-slate-700 p-10">
        Loading dashboard...
      </div>
    );
  }

  const completedTasks =
    allTasks.filter((t) => t.status === "done").length;

  const inProgressTasks =
    allTasks.filter((t) => t.status === "in-progress").length;

  const stats = [
    {
      label: "Total Projects",
      value: projects.length,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      label: "Total Tasks",
      value: allTasks.length,
      color: "text-indigo-600",
      bg: "bg-indigo-100",
    },
    {
      label: "In Progress",
      value: inProgressTasks,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
    {
      label: "Completed Tasks",
      value: completedTasks,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
  ];

  return (
    <>
      <div className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">

        {/* TOP */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Good morning, {user?.name?.split(" ")[0]} 👋
            </h2>

            <p className="text-slate-500 mt-2 text-sm leading-relaxed">
              {formatDate(new Date().toISOString())} · Your workspace overview for today.
            </p>
          </div>

          <Button
            size="lg"
            onClick={() => setOpenTaskModal(true)}
          >
            + New Task
          </Button>
        </div>
<div className="relative w-full h-[clamp(180px,25vw,280px)] overflow-hidden rounded-2xl border border-blue-100">
  <Image
    src="/images/3.jpg"
    alt="Workspace"
    fill
    className="object-cover object-center"
    priority
  />
</div>
        {/* STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, color, bg }) => (
            <Card
              key={label}
              hover
              className="flex flex-col items-center justify-center text-center p-6 bg-white border border-blue-100"
            >
              <div className={`h-2 w-2 rounded-full ${bg} mb-3`} />

              <p className={`text-4xl font-bold ${color}`}>
                {value}
              </p>

              <p className="text-sm text-slate-500 mt-2">
                {label}
              </p>
            </Card>
          ))}
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* RECENT PROJECTS */}
          <Card className="lg:col-span-2 bg-white border border-blue-100">

            <h3 className="text-base font-semibold text-slate-900 mb-4">
              Recent Projects
            </h3>

            {projects.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <img
                  src="/images/8.JPG"
                  alt="No projects"
                  className="w-48 mb-4 opacity-80"
                />

                <p className="text-sm text-slate-500">
                  No projects yet. Create your first one!
                </p>
              </div>
            ) : (
              <div className="space-y-3">

                {projects.slice(0, 5).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 py-2 border-b border-blue-100 last:border-0"
                  >
                    <div
                      className="h-3 w-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: p.color }}
                    />

                    <div className="flex-1 min-w-0">

                      <p className="text-sm font-medium text-slate-900 truncate">
                        {p.name}
                      </p>

                      <p className="text-xs text-slate-500">
                        {
                          allTasks.filter(
                            (t) => t.projectId === p.id
                          ).length
                        }{" "}
                        tasks
                      </p>
                    </div>

                    <span className="text-xs text-slate-400">
                      {timeAgo(p.updatedAt)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* ACTIVITY */}
          <Card className="bg-white border border-blue-100">

            <div className="mb-4 rounded-xl overflow-hidden">
              <Image
                src="/images/8.jpg"
                alt="Activity"
                width={800}
                height={300}
                className="w-full h-auto object-contain"
              />
            </div>

            <h3 className="text-base font-semibold text-slate-900 mb-4">
              Activity
            </h3>

            <div className="space-y-4">

              {FAKE_ACTIVITY.map(({ id, text, time }) => (
                <div key={id} className="flex gap-3">

                  <div className="h-2 w-2 rounded-full bg-blue-500 mt-2" />

                  <div>
                    <p className="text-sm text-slate-700">
                      {text}
                    </p>

                    <p className="text-xs text-slate-400 mt-0.5">
                      {timeAgo(time)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* TASK MODAL */}
      <Modal
        isOpen={openTaskModal}
        onClose={() => setOpenTaskModal(false)}
        title="Create New Task"
      >
        <TaskForm
          onCreate={addTask}
          onClose={() => setOpenTaskModal(false)}
        />
      </Modal>
    </>
  );
}