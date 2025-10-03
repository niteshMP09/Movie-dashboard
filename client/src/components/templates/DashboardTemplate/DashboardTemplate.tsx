import React from "react";
import { Header } from "../../organisms/Header/Header";

interface DashboardTemplateProps {
  children: React.ReactNode;
  onLogout: () => void;
}

export const DashboardTemplate: React.FC<DashboardTemplateProps> = ({
  children,
  onLogout,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#011d2f]">
      <Header onLogout={onLogout} />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
};
