import React from "react";
import { MovieCard } from "../../molecules/MovieCard/MovieCard";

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

export const MovieList: React.FC<MovieListProps> = ({
  movies,
  onEdit,
  onDelete,
}) => {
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
};
