// utils/constants.ts

export const APP_NAME = "DevBoard";

export const PROJECT_COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
];

export const STATUS_LABELS: Record<string, string> = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

export const PRIORITY_LABELS: Record<string, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const STORAGE_KEYS = {
  PROJECTS: "devboard_projects",
  TASKS: "devboard_tasks",
  USER: "devboard_user",
  TOKEN: "devboard_token",
};