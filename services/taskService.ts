// services/taskService.ts

import {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
} from "@/types";

import { generateId } from "@/utils/formatDate";
import { STORAGE_KEYS } from "@/utils/constants";

// --------------------
// helpers
// --------------------

function readTasks(): Task[] {
  try {
    const stored = localStorage.getItem(
      STORAGE_KEYS.TASKS
    );

    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function writeTasks(tasks: Task[]) {
  localStorage.setItem(
    STORAGE_KEYS.TASKS,
    JSON.stringify(tasks)
  );
}

// --------------------
// fetch by project
// --------------------

export async function fetchTasksByProject(
  projectId: string,
  ownerId: string
): Promise<Task[]> {
  await new Promise((res) => setTimeout(res, 400));

  return readTasks().filter(
    (task) =>
      task.projectId === projectId &&
      task.ownerId === ownerId
  );
}

// --------------------
// fetch all user tasks
// --------------------

export async function fetchAllTasks(
  ownerId: string
): Promise<Task[]> {
  await new Promise((res) => setTimeout(res, 400));

  return readTasks().filter(
    (task) => task.ownerId === ownerId
  );
}

// --------------------
// create
// --------------------

export async function createTask(
  input: CreateTaskInput,
  ownerId: string
): Promise<Task> {
  await new Promise((res) => setTimeout(res, 400));

  const existing = readTasks().filter(
    (t) => t.projectId === input.projectId
  );

  const maxOrder = existing.reduce(
    (max, t) => Math.max(max, t.order),
    -1
  );

  const now = new Date().toISOString();

  const task: Task = {
    id: generateId(),

    ...input,

    ownerId,

    order: maxOrder + 1,

    createdAt: now,
    updatedAt: now,
  };

  const all = readTasks();

  writeTasks([...all, task]);

  return task;
}

// --------------------
// update
// --------------------

export async function updateTask(
  input: UpdateTaskInput
): Promise<Task> {
  await new Promise((res) => setTimeout(res, 400));

  const all = readTasks();

  const index = all.findIndex(
    (t) => t.id === input.id
  );

  if (index === -1) {
    throw new Error("Task not found");
  }

  const updated: Task = {
    ...all[index],
    ...input,
    updatedAt: new Date().toISOString(),
  };

  all[index] = updated;

  writeTasks(all);

  return updated;
}

// --------------------
// delete
// --------------------

export async function deleteTask(
  id: string
): Promise<void> {
  await new Promise((res) => setTimeout(res, 400));

  writeTasks(
    readTasks().filter((t) => t.id !== id)
  );
}

// --------------------
// update status
// --------------------

export async function updateTaskStatus(
  id: string,
  status: Task["status"]
): Promise<Task> {
  return updateTask({
    id,
    status,
  });
}