"use client";

import {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

import {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  TaskFilters,
  KanbanColumn,
} from "@/types/task";

import {
  fetchTasksByProject,
  fetchAllTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
} from "@/services/taskService";

import { STATUS_LABELS } from "@/utils/constants";

interface UseTasksOptions {
  projectId?: string;
  ownerId?: string;
}

const DEFAULT_FILTERS: TaskFilters = {
  search: "",
  status: "all",
  priority: "all",
  projectId: "all",
};

export function useTasks({
  projectId,
  ownerId,
}: UseTasksOptions = {}) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] =
    useState<TaskFilters>(DEFAULT_FILTERS);

  // --------------------
  // load tasks
  // --------------------

  const load = useCallback(async () => {
    if (!ownerId) return;

    setIsLoading(true);
    setError(null);

    try {
      let data: Task[] = [];

      if (projectId) {
        data = await fetchTasksByProject(
          projectId,
          ownerId
        );
      } else {
        data = await fetchAllTasks(ownerId);
      }

      setTasks(data);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Failed to load tasks."
      );
    } finally {
      setIsLoading(false);
    }
  }, [projectId, ownerId]);

  useEffect(() => {
    load();
  }, [load]);

  // --------------------
  // filtered tasks
  // --------------------

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (
        filters.search &&
        !task.title
          .toLowerCase()
          .includes(filters.search.toLowerCase())
      ) {
        return false;
      }

      if (
        filters.status !== "all" &&
        task.status !== filters.status
      ) {
        return false;
      }

      if (
        filters.priority !== "all" &&
        task.priority !== filters.priority
      ) {
        return false;
      }

      if (
        filters.projectId !== "all" &&
        task.projectId !== filters.projectId
      ) {
        return false;
      }

      return true;
    });
  }, [tasks, filters]);

  // --------------------
  // kanban columns
  // --------------------

  const kanbanColumns = useMemo((): KanbanColumn[] => {
    const statuses: Task["status"][] = [
      "todo",
      "in-progress",
      "done",
    ];

    return statuses.map((status) => ({
      id: status,
      title: STATUS_LABELS[status],
      tasks: filteredTasks.filter(
        (t) => t.status === status
      ),
    }));
  }, [filteredTasks]);

  // --------------------
  // create
  // --------------------

  const addTask = useCallback(
    async (input: CreateTaskInput) => {
      if (!ownerId) {
        throw new Error("Not authenticated");
      }

      const tempId = "temp-" + Date.now();

      const optimisticTask: Task = {
        id: tempId,

        ...input,

        ownerId,

        order: 0,

        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setTasks((prev) => [
        optimisticTask,
        ...prev,
      ]);

      try {
        const created = await createTask(
          input,
          ownerId
        );

        setTasks((prev) =>
          prev.map((t) =>
            t.id === tempId ? created : t
          )
        );

        return created;
      } catch (err) {
        setTasks((prev) =>
          prev.filter((t) => t.id !== tempId)
        );

        throw err;
      }
    },
    [ownerId]
  );

  // --------------------
  // update
  // --------------------

  const editTask = useCallback(
    async (input: UpdateTaskInput) => {
      const previous = tasks;

      setTasks((prev) =>
        prev.map((t) =>
          t.id === input.id
            ? { ...t, ...input }
            : t
        )
      );

      try {
        const updated = await updateTask(input);

        setTasks((prev) =>
          prev.map((t) =>
            t.id === updated.id ? updated : t
          )
        );

        return updated;
      } catch (err) {
        setTasks(previous);

        throw err;
      }
    },
    [tasks]
  );

  // --------------------
  // delete
  // --------------------

  const removeTask = useCallback(
    async (id: string) => {
      const previous = tasks;

      setTasks((prev) =>
        prev.filter((t) => t.id !== id)
      );

      try {
        await deleteTask(id);
      } catch (err) {
        setTasks(previous);

        throw err;
      }
    },
    [tasks]
  );

  // --------------------
  // drag and drop
  // --------------------

  const changeTaskStatus = useCallback(
    async (
      id: string,
      status: Task["status"]
    ) => {
      const previous = tasks;

      setTasks((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...t, status }
            : t
        )
      );

      try {
        const updated =
          await updateTaskStatus(id, status);

        setTasks((prev) =>
          prev.map((t) =>
            t.id === updated.id ? updated : t
          )
        );

        return updated;
      } catch (err) {
        setTasks(previous);

        throw err;
      }
    },
    [tasks]
  );

  // --------------------
  // filters
  // --------------------

  const updateFilters = useCallback(
    (partial: Partial<TaskFilters>) => {
      setFilters((prev) => ({
        ...prev,
        ...partial,
      }));
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    kanbanColumns,

    isLoading,
    error,

    filters,

    addTask,
    editTask,
    removeTask,
    changeTaskStatus,

    updateFilters,
    resetFilters,

    reload: load,
  };
}