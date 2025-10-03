import React from "react";

interface TypographyProps {
  variant?: "h1" | "h2" | "h3" | "body" | "caption";
  children: React.ReactNode;
  className?: string;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = "body",
  children,
  className = "",
}) => {
  const styles: Record<string, string> = {
    h1: "text-3xl font-bold text-white",
    h2: "text-2xl font-semibold text-white",
    h3: "text-xl font-semibold text-white",
    body: "text-base text-gray-300",
    caption: "text-sm text-gray-400",
  };

  const Component = variant.startsWith("h") ? variant : "p";

  return (
    <Component className={`${styles[variant]} ${className}`}>
      {children}
    </Component>
  );
};
