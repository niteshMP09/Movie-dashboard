import { MovieCard } from "@/components/molecules";
import { Typography, Button } from "@/components/atoms";
import { useNavigate } from "react-router-dom";

interface Movie {
  id: string;
  title: string;
  year: number;
  posterUrl: string;
}

interface MovieListProps {
  movies: Movie[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function MovieList({ movies, onEdit, onDelete }: MovieListProps) {
  const navigate = useNavigate();
  if (!movies || movies.length === 0) {
    return (
      <div className="min-h-[calc(100vh-112px)] w-full flex flex-col items-center justify-center text-center px-4">
        <Typography variant="h2" className="mb-6">
          Your movie list is empty
        </Typography>
        <Button
          variant="primary"
          onClick={() => navigate("/movies/create")}
          className="px-6 py-2.5"
        >
          Add a new movie
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          title={movie.title}
          year={movie.year}
          posterUrl={movie.posterUrl}
          onEdit={() => onEdit(movie.id)}
          onDelete={() => onDelete(movie.id)}
        />
      ))}
    </div>
  );
}
