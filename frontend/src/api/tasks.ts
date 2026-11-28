
import api from "./axios";
import type { Task } from "../types/task";

export interface TaskCreate {
  title: string;
  description: string | null;
  status: "pending" | "in_progress" | "completed";
  priority: "low" | "medium" | "high";
  due_date: string | null;
}

export const getProjectTasks = async (
  projectId: number
): Promise<Task[]> => {
  const response = await api.get<Task[]>(
    `/projects/${projectId}/tasks/`
  );
  return response.data;
};

export const createTask = async (
  projectId: number,
  data: TaskCreate
): Promise<Task> => {
  const response = await api.post<Task>(
    `/projects/${projectId}/tasks/`,
    data
  );
  return response.data;
};

export const updateTask = async (
  projectId: number,
  taskId: number,
  data: {
    title?: string;
    description?: string | null;
    status?: "pending" | "in_progress" | "completed";
    priority?: "low" | "medium" | "high";
    due_date?: string | null;
  }
): Promise<Task> => {
  const response = await api.patch<Task>(
    `/projects/${projectId}/tasks/${taskId}`,
    data
  );

  return response.data;
};


export const deleteTask = async (
  projectId: number,
  taskId: number
): Promise<void> => {
  await api.delete(
    `/projects/${projectId}/tasks/${taskId}`
  );
};