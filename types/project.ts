// types/project.ts

export type ProjectStatus = "active" | "paused" | "completed" | "archived";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  color: string;           // hex color for visual identity e.g. "#6366f1"
  createdAt: string;       // ISO date string
  updatedAt: string;
  ownerId: string;         // user who created it
  taskCount?: number;      // computed — total tasks in project
  completedTaskCount?: number;
}

export interface CreateProjectInput {
  name: string;
  description: string;
  status: ProjectStatus;
  color: string;
}

export interface UpdateProjectInput extends Partial<CreateProjectInput> {
  id: string;
}