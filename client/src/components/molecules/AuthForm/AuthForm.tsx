import React, { useState } from "react";
import { FormField } from "../FormField/FormField";
import { Checkbox } from "../../atoms/Checkbox/Checkbox";
import { Button } from "../../atoms/Button/Button";

interface AuthFormProps {
  onSubmit: (email: string, password: string) => void;
}

export const AuthForm: React.FC<AuthFormProps> = ({ onSubmit }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(email, password);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormField
        label="Email"
        placeholder="Enter your email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <FormField
        label="Password"
        placeholder="Enter your password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Checkbox
        id="remember"
        label="Remember me"
        checked={remember}
        onChange={(e) => setRemember(e.target.checked)}
      />

      <Button type="submit" variant="primary" fullWidth>
        Login
      </Button>
    </form>
  );
};
