import React from "react";
import { AuthTemplate } from "../../templates/AuthTemplate/AuthTemplate";
import { LoginForm } from "../../organisms/LoginForm/LoginForm";

export const LoginPage: React.FC = () => {
  const handleLogin = (email: string, password: string) => {
    console.log("Login with:", { email, password });
    // TODO: call NestJS /auth/login API
  };

  return (
    <AuthTemplate>
      <LoginForm onLogin={handleLogin} />
    </AuthTemplate>
  );
};
