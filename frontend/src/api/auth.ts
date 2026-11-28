import api from "./axios";
import type {
  User,
  RegisterData,
  LoginData,
  TokenResponse,
} from "../types/auth";

export const registerUser = async (
  data: RegisterData
): Promise<User> => {
  const response = await api.post<User>("/auth/register", data);
  return response.data;
};

export const loginUser = async (
  data: LoginData
): Promise<TokenResponse> => {
  const formData = new URLSearchParams();

  formData.append("username", data.username);
  formData.append("password", data.password);

  const response = await api.post<TokenResponse>(
    "/auth/login",
    formData,
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  localStorage.setItem("access_token", response.data.access_token);

  return response.data;
};

export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get<User>("/auth/me");
  return response.data;
};

export const logoutUser = (): void => {
  localStorage.removeItem("access_token");
};