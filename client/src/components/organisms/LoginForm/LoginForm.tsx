import { Typography } from "../../atoms/Typography/Typography";
import { AuthForm } from "../../molecules/AuthForm/AuthForm";

interface LoginFormProps {
  onLogin: (email: string, password: string) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  return (
    <div className="w-full max-w-md rounded-xl bg-[#023047] p-10 shadow-lg">
      <Typography variant="h2" className="text-center mb-6">
        Sign In
      </Typography>
      <AuthForm onSubmit={onLogin} />
    </div>
  );
}
