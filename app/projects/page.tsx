"use client";

import { useState } from "react";
import Image from "next/image";

import { useAuth } from "@/hooks/useAuth";
import { useProjects } from "@/hooks/useProjects";

import ProjectCard from "@/components/projects/ProjectCard";
import ProjectForm from "@/components/projects/ProjectForm";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

import type { CreateProjectInput } from "@/types";

const DEFAULT_FORM: CreateProjectInput = {
  name: "",
  description: "",
  status: "active",
  color: "#6366f1",
};

export default function ProjectsPage() {
  const { user } = useAuth();

  const { projects, isLoading, addProject, removeProject } = useProjects(
    user?.id ?? null
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleCreate = async (data: CreateProjectInput) => {
    setSaving(true);
    try {
      await addProject(data);
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project? All its tasks will also be deleted."))
      return;

    setDeletingId(id);
    try {
      await removeProject(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F8FF] p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Projects
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              {projects.length} project{projects.length !== 1 ? "s" : ""}
            </p>
          </div>

          <Button onClick={() => setModalOpen(true)}>
            + New Project
          </Button>
        </div>

        {/* Loading */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin h-8 w-8 rounded-full border-2 border-indigo-500 border-t-transparent" />
          </div>
        ) : projects.length === 0 ? (
          <Card className="text-center py-16 flex flex-col items-center border-2 border-dashed border-slate-200">
            <Image
              src="/images/4.jpg"
              alt="Empty projects"
              width={208}
              height={208}
              className="mb-6 opacity-60 rounded-lg"
            />

            <p className="text-slate-500 mb-4 font-medium">
              No projects yet.
            </p>

            <Button onClick={() => setModalOpen(true)}>
              Create your first project
            </Button>
          </Card>
        ) : (
          /* Projects Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={handleDelete}
                loading={deletingId === project.id}
              />
            ))}
          </div>
        )}

        {/* Create Project Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="New Project"
        >
          <ProjectForm onSubmit={handleCreate} loading={saving} />
        </Modal>
      </div>
    </div>
  );
}