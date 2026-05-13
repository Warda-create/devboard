// services/projectService.ts

import {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
  Task,
} from "@/types";

import { generateId } from "@/utils/formatDate";
import { STORAGE_KEYS } from "@/utils/constants";

// --------------------
// helpers
// --------------------

function readProjects(): Project[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function writeProjects(projects: Project[]) {
  localStorage.setItem(
    STORAGE_KEYS.PROJECTS,
    JSON.stringify(projects)
  );
}

function readTasks(): Task[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.TASKS);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

// attach live stats to projects
function withProjectStats(projects: Project[]): Project[] {
  const tasks = readTasks();

  return projects.map((project) => {
    const projectTasks = tasks.filter(
      (task) => task.projectId === project.id
    );

    const completedTasks = projectTasks.filter(
      (task) => task.status === "done"
    );

    return {
      ...project,
      taskCount: projectTasks.length,
      completedTaskCount: completedTasks.length,
    };
  });
}

// --------------------
// API-like functions
// --------------------

export async function fetchProjects(
  ownerId: string
): Promise<Project[]> {
  await new Promise((res) => setTimeout(res, 400));

  const projects = readProjects().filter(
    (p) => p.ownerId === ownerId
  );

  return withProjectStats(projects);
}

export async function fetchProjectById(
  id: string
): Promise<Project | null> {
  await new Promise((res) => setTimeout(res, 300));

  const project =
    readProjects().find((p) => p.id === id) || null;

  if (!project) return null;

  return withProjectStats([project])[0];
}

export async function createProject(
  input: CreateProjectInput,
  ownerId: string
): Promise<Project> {
  await new Promise((res) => setTimeout(res, 400));

  const now = new Date().toISOString();

  const project: Project = {
    id: generateId(),
    ...input,
    ownerId,
    createdAt: now,
    updatedAt: now,
  };

  const all = readProjects();

  writeProjects([project, ...all]);

  return {
    ...project,
    taskCount: 0,
    completedTaskCount: 0,
  };
}

export async function updateProject(
  input: UpdateProjectInput
): Promise<Project> {
  await new Promise((res) => setTimeout(res, 400));

  const all = readProjects();

  const index = all.findIndex((p) => p.id === input.id);

  if (index === -1) {
    throw new Error("Project not found");
  }

  const updated: Project = {
    ...all[index],
    ...input,
    updatedAt: new Date().toISOString(),
  };

  all[index] = updated;

  writeProjects(all);

  return withProjectStats([updated])[0];
}

export async function deleteProject(
  id: string
): Promise<void> {
  await new Promise((res) => setTimeout(res, 400));

  const all = readProjects();

  writeProjects(
    all.filter((p) => p.id !== id)
  );

  // also delete project tasks
  const tasks = readTasks();

  const filteredTasks = tasks.filter(
    (task) => task.projectId !== id
  );

  localStorage.setItem(
    STORAGE_KEYS.TASKS,
    JSON.stringify(filteredTasks)
  );
}