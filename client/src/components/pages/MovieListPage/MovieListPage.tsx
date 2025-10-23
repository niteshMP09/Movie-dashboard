import { Waves } from "@/components/atoms/wave/wave";
import { MovieList } from "@/components/organisms";
import { DashboardTemplate } from "@/components/templates";
import { authApi, movieApi } from "@/services";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function MovieListPage() {
  const [movies, setMovies] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await movieApi.getMovies();
        setMovies(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMovies();
  }, []);

  const handleEdit = (id: string) => navigate(`/movies/${id}/edit`);
  const handleDelete = async (id: string) => {
    await movieApi.deleteMovie(Number(id));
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
      <Waves />
    </DashboardTemplate>
  );
}
