import React from "react";

export const AuthTemplate: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#022C43]">
      {children}
    </div>
  );
};
