import React from "react";
import { DashboardTemplate } from "../../templates/DashboardTemplate/DashboardTemplate";
import { MovieForm } from "../../organisms/MovieForm/MovieForm";

export const MovieEditPage: React.FC = () => {
  const handleSubmit = (title: string, year: number, poster: File | null) => {
    console.log("Edit movie:", { title, year, poster });
    // TODO: call NestJS /movies/:id PATCH API
  };

  return (
    <DashboardTemplate onLogout={() => console.log("logout")}>
      <MovieForm
        initialTitle="Inception"
        initialYear={2010}
        initialPoster="/inception.jpg"
        onSubmit={handleSubmit}
      />
    </DashboardTemplate>
  );
};
