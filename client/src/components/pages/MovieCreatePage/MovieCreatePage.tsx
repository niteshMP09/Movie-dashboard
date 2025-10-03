import React from "react";
import { DashboardTemplate } from "../../templates/DashboardTemplate/DashboardTemplate";
import { MovieForm } from "../../organisms/MovieForm/MovieForm";

export const MovieCreatePage: React.FC = () => {
  const handleSubmit = (title: string, year: number, poster: File | null) => {
    console.log("Create movie:", { title, year, poster });
    // TODO: call NestJS /movies POST API
  };

  return (
    <DashboardTemplate onLogout={() => console.log("logout")}>
      <MovieForm onSubmit={handleSubmit} />
    </DashboardTemplate>
  );
};
