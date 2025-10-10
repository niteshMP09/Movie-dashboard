import React from "react";
import { Header } from "../../organisms/Header/Header";

interface DashboardTemplateProps {
  children: React.ReactNode;
  onLogout: () => void;
}

export function DashboardTemplate({
  children,
  onLogout,
}: DashboardTemplateProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#011d2f]">
      <Header onLogout={onLogout} />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
