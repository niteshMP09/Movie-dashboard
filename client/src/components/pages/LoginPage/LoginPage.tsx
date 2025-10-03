import { useState } from "react";
import { Input } from "../components/atoms/Input/Input";
import { Button } from "../components/atoms/Button/Button";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    setError("");
    console.log({ email, password });
    // TODO: Call your NestJS /auth/login API here
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#022C43]">
      {/* Background wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg
          className="relative block w-full h-20"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            d="M321.39 56.39c58-10.79 114.13-30.53 
              172-41.86 82-15.89 168.06-15.38 
              250 3.57C823.78 37.8 906.67 74 
              985 92.88c70.3 17.17 136.49 
              22.59 215 14.9v13.29H0V97.77
              c47.47 1.63 95.27-6.48 
              142.22-18.36 64.78-16.37 
              127.53-36.77 179.17-23.02z"
            fill="#023047"
          ></path>
        </svg>
      </div>

      {/* Card */}
      <div className="z-10 w-full max-w-sm rounded-xl px-8 py-10 shadow-lg">
        {/* Title */}
        <h2 className="text-center text-3xl font-bold text-white mb-8">
          Sign in
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!email && error ? "Email is required" : ""}
            isActive={!!email}
          />

          <Input
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!password && error ? "Password is required" : ""}
            isActive={!!password}
          />

          <div className="flex items-center gap-2 text-sm text-gray-300">
            <input type="checkbox" id="remember" className="accent-green-500" />
            <label htmlFor="remember">Remember me</label>
          </div>

          <Button variant="primary" fullWidth>
            Login
          </Button>
        </form>
      </div>
    </div>
  );
}
