import React from "react";

interface AuthTemplateProps {
  children: React.ReactNode;
}

export function AuthTemplate({ children }: AuthTemplateProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#022C43]">
      {children}
    </div>
  );
}
