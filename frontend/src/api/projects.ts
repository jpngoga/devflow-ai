import api from "./axios";
import type {
  Project,
  ProjectCreate,
  ProjectUpdate,
} from "../types/project";

export const getProjects = async (): Promise<Project[]> => {
  const response = await api.get<Project[]>("/projects/");
  return response.data;
};

export const createProject = async (
  data: ProjectCreate
): Promise<Project> => {
  const response = await api.post<Project>("/projects/", data);
  return response.data;
};

export const updateProject = async (
  projectId: number,
  data: ProjectUpdate
): Promise<Project> => {
  const response = await api.patch<Project>(
    `/projects/${projectId}`,
    data
  );
  return response.data;
};

export const deleteProject = async (
  projectId: number
): Promise<void> => {
  await api.delete(`/projects/${projectId}`);
};