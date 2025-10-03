import React, { useState } from "react";
import { DashboardTemplate } from "../../templates/DashboardTemplate/DashboardTemplate";
import { MovieList } from "../../organisms/MovieList/MovieList";

export const MovieListPage: React.FC = () => {
  const [movies, setMovies] = useState([
    { id: "1", title: "Inception", year: 2010, posterUrl: "/inception.jpg" },
    {
      id: "2",
      title: "Interstellar",
      year: 2014,
      posterUrl: "/interstellar.jpg",
    },
  ]);

  const handleEdit = (id: string) => console.log("Edit movie", id);
  const handleDelete = (id: string) =>
    setMovies((prev) => prev.filter((m) => m.id !== id));

  return (
    <DashboardTemplate onLogout={() => console.log("logout")}>
      <MovieList movies={movies} onEdit={handleEdit} onDelete={handleDelete} />
    </DashboardTemplate>
  );
};
