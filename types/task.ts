// types/task.ts

export type TaskStatus = "todo" | "in-progress" | "done";

export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;

  title: string;
  description?: string;

  status: TaskStatus;
  priority: TaskPriority;

  ownerId: string;
  projectId: string;

  order: number;

  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;

  status: TaskStatus;
  priority: TaskPriority;

  projectId: string;
}

export interface UpdateTaskInput {
  id: string;

  title?: string;
  description?: string;

  status?: TaskStatus;
  priority?: TaskPriority;

  projectId?: string;

  order?: number;
}

export interface TaskFilters {
  search: string;
  status: TaskStatus | "all";
  priority: TaskPriority | "all";
  projectId: string | "all";
}

export interface KanbanColumn {
  id: TaskStatus;
  title: string;
  tasks: Task[];
}