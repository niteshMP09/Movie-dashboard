import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { movieApi } from "../../../services/movieApi";
import { DashboardTemplate } from "../../templates/DashboardTemplate/DashboardTemplate";
import { MovieForm } from "../../organisms/MovieForm/MovieForm";

export const MovieEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [year, setYear] = useState<number>(0);
  const [posterUrl, setPosterUrl] = useState<string>("");

  useEffect(() => {
    if (!id) return;

    const fetchMovie = async () => {
      try {
        const data = await movieApi.getMovieById(Number(id));
        setTitle(data.title);
        setYear(data.publishingYear);
        setPosterUrl(data.posterUrl);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const handleSubmit = async (
    newTitle: string,
    newYear: number,
    poster: File | null
  ) => {
    try {
      const formData = new FormData();
      formData.append("title", newTitle);
      formData.append("publishingYear", newYear.toString());
      if (poster) formData.append("poster", poster);

      await movieApi.updateMovie(Number(id), formData);
      navigate("/movies");
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <DashboardTemplate onLogout={() => navigate("/")}>
      <MovieForm
        initialTitle={title}
        initialYear={year}
        initialPoster={posterUrl}
        onSubmit={handleSubmit}
      />
    </DashboardTemplate>
  );
};
