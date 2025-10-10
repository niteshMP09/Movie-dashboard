import apiClient from "./apiClient.ts";

export const authApi = {
  login: async (email: string, password: string) => {
    const { data } = await apiClient.post("/auth/login", { email, password });
    localStorage.setItem("token", data.access_token);
    return data;
  },
  register: async (email: string, password: string) => {
    const { data } = await apiClient.post("/auth/register", {
      email,
      password,
    });
    return data;
  },
  logout: () => {
    localStorage.removeItem("token");
  },
};
