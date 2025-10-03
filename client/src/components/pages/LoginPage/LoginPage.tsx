import React from "react";
import { useNavigate } from "react-router-dom";
import { AuthTemplate } from "../../templates/AuthTemplate/AuthTemplate";
import { LoginForm } from "../../organisms/LoginForm/LoginForm";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = async (email: string, password: string) => {
    try {
      await login(email, password);
      navigate("/movies");
    } catch (error) {
      console.error(error);
      alert("Invalid credentials");
    }
  };

  return (
    <AuthTemplate>
      <LoginForm onLogin={handleLogin} />
    </AuthTemplate>
  );
};
