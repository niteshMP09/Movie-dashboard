import apiClient from "./apiClient.ts";

export const login = async (email: string, password: string) => {
  const { data } = await apiClient.post("/auth/login", { email, password });
  localStorage.setItem("token", data.access_token); // store JWT
  return data;
};

export const register = async (email: string, password: string) => {
  const { data } = await apiClient.post("/auth/register", { email, password });
  return data;
};

export const logout = () => {
  localStorage.removeItem("token");
};
