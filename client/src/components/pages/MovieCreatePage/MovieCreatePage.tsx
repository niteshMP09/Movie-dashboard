import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardTemplate } from "../../templates/DashboardTemplate/DashboardTemplate";
import { movieApi } from "../../../services";
import { Input } from "../../atoms/Input/Input"; // adjust path
import { FormField } from "../../molecules/FormField/FormField";
import { Button } from "../../atoms/Button/Button";

export const MovieCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [poster, setPoster] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    title?: string;
    year?: string;
    poster?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Simple validation
    const newErrors: typeof errors = {};
    if (!title) newErrors.title = "Title is required";
    if (!year) newErrors.year = "Year is required";
    if (!poster) newErrors.poster = "Poster is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const movie = await movieApi.createMovie(title, Number(year), poster!);
      console.log("Movie created:", movie);
      navigate("/movies");
    } catch (err) {
      console.error(err);
      alert("Error creating movie");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardTemplate
      onLogout={() => {
        localStorage.removeItem("access_token");
        navigate("/");
      }}
    >
      <div className="max-w-md mx-auto mt-10 p-6 bg-[#0f2027] rounded shadow">
        <h2 className="text-xl font-bold mb-4 text-white">Create Movie</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <FormField
            label="Title"
            placeholder="Enter movie title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={errors.title}
          />
          <FormField
            label="Publishing Year"
            placeholder="Enter year"
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            error={errors.year}
          />
          <Input
            label="Poster"
            type="file"
            onChange={(e) => setPoster(e.target.files?.[0] || null)}
            error={errors.poster}
          />
          <Button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded mt-2"
          >
            {loading ? "Uploading..." : "Create Movie"}
          </Button>
        </form>
      </div>
    </DashboardTemplate>
  );
};
