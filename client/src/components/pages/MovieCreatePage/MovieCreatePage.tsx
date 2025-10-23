import { Button, Input } from "@/components/atoms";
import { PosterDropzone } from "@/components/atoms/PosterDropzone/PosterDropzone";
import { Waves } from "@/components/atoms/wave/wave";
import { FormField } from "@/components/molecules";
import { DashboardTemplate } from "@/components/templates";
import { movieApi } from "@/services";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export function MovieCreatePage() {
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
  const [preview, setPreview] = useState<string | null>(null);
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

  const onPosterChange = (file: File | null) => {
    setPoster(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  return (
    <DashboardTemplate
      onLogout={() => {
        localStorage.removeItem("access_token");
        navigate("/");
      }}
    >
      <div className="px-6 py-10">
        <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-16 md:ml-20">
          Create a new movie
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
        >
          <PosterDropzone
            preview={preview}
            onFileSelect={onPosterChange}
            error={errors.poster}
          />
          <div className="max-w-md w-full">
            <FormField
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              error={errors.title}
            />
            <div className="mt-4">
              <FormField
                placeholder="Publishing year"
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                error={errors.year}
              />
            </div>

            <div className="mt-6 flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/movies")}
                className="px-5 py-2"
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" className="px-5 py-2">
                {loading ? "Submitting..." : "Submit"}
              </Button>
            </div>
          </div>
        </form>
      </div>
      <Waves />
    </DashboardTemplate>
  );
}
