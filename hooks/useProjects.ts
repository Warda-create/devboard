"use client";

import { useState, useEffect, useCallback } from "react";
import { Project, CreateProjectInput, UpdateProjectInput } from "@/types";
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
} from "@/services/projectService";

export function useProjects(ownerId: string | null) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!ownerId) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchProjects(ownerId);
      setProjects(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load projects.");
    } finally {
      setIsLoading(false);
    }
  }, [ownerId]);

  useEffect(() => {
    load();
  }, [load]);

  const addProject = useCallback(
    async (input: CreateProjectInput): Promise<Project> => {
      if (!ownerId) throw new Error("Not authenticated.");

      try {
        setIsLoading(true);
        const created = await createProject(input, ownerId);
        setProjects((prev) => [created, ...prev]);
        return created;
      } finally {
        setIsLoading(false);
      }
    },
    [ownerId]
  );

  const editProject = useCallback(
    async (input: UpdateProjectInput): Promise<Project> => {
      try {
        setIsLoading(true);
        const updated = await updateProject(input);

        setProjects((prev) =>
          prev.map((p) => (p.id === updated.id ? updated : p))
        );

        return updated;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const removeProject = useCallback(async (id: string) => {
    try {
      setIsLoading(true);
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    projects,
    isLoading,
    error,
    addProject,
    editProject,
    removeProject,
    reload: load,
  };
}