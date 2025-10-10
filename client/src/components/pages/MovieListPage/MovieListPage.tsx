import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteMovie, getMovies } from "../../../services/movies";
import { DashboardTemplate } from "../../templates/DashboardTemplate/DashboardTemplate";
import { MovieList } from "../../organisms/MovieList/MovieList";
import { authApi } from "../../../services";

export const MovieListPage: React.FC = () => {
  const [movies, setMovies] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getMovies();
        setMovies(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMovies();
  }, []);

  const handleEdit = (id: string) => navigate(`/movies/${id}/edit`);
  const handleDelete = async (id: string) => {
    await deleteMovie(Number(id));
    setMovies((prev) => prev.filter((m) => m.id !== Number(id)));
  };

  return (
    <DashboardTemplate
      onLogout={() => {
        authApi.logout();
        navigate("/");
      }}
    >
      <MovieList movies={movies} onEdit={handleEdit} onDelete={handleDelete} />
    </DashboardTemplate>
  );
};
