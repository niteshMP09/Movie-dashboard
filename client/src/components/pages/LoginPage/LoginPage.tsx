import React from "react";
import { useNavigate } from "react-router-dom";
import { AuthTemplate } from "../../templates/AuthTemplate/AuthTemplate";
import { LoginForm } from "../../organisms/LoginForm/LoginForm";
import { authApi } from "../../../services";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = async (email: string, password: string) => {
    try {
      await authApi.login(email, password);
      navigate("/movies");
    } catch (error: any) {
      if (error.response) {
        alert(error.response.data.message || "Login failed");
      } else if (error.request) {
        alert("No response from server. Please try again later.");
      } else {
        alert("Unexpected error occurred. Please try again.");
      }
    }
  };

  return (
    <AuthTemplate>
      <LoginForm onLogin={handleLogin} />
    </AuthTemplate>
  );
};
