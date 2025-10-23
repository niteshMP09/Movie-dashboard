import { Typography } from "@/components/atoms";
import { Waves } from "@/components/atoms/wave/wave";
import { AuthForm } from "@/components/molecules";

interface LoginFormProps {
  onLogin: (email: string, password: string) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-lg px-6">
        <div className="mx-auto w-full rounded-2xl p-5">
          <Typography
            variant="h2"
            className="text-center mb-16 tracking-wide text-8xl"
          >
            Sign in
          </Typography>
          <AuthForm onSubmit={onLogin} />
        </div>
      </div>
      <Waves />
    </div>
  );
}
