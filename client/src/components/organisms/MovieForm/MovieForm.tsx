import React, { useState } from "react";
import { FormField } from "../../molecules/FormField/FormField";
import { Button } from "../../atoms/Button/Button";

interface MovieFormProps {
  initialTitle?: string;
  initialYear?: number;
  initialPoster?: string;
  onSubmit: (title: string, year: number, poster: File | null) => void;
}

export const MovieForm: React.FC<MovieFormProps> = ({
  initialTitle = "",
  initialYear,
  initialPoster,
  onSubmit,
}) => {
  const [title, setTitle] = useState(initialTitle);
  const [year, setYear] = useState(initialYear?.toString() || "");
  const [poster, setPoster] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(title, parseInt(year), poster);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormField
        label="Movie Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <FormField
        label="Publishing Year"
        type="number"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />

      <div>
        <label className="text-sm text-white">Poster</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPoster(e.target.files?.[0] || null)}
          className="mt-2 block w-full text-sm text-gray-300
            file:mr-4 file:py-2 file:px-4
            file:rounded-md file:border-0
            file:text-sm file:font-semibold
            file:bg-emerald-500 file:text-white
            hover:file:bg-emerald-600"
        />
      </div>

      <Button type="submit" variant="primary" fullWidth>
        Save Movie
      </Button>
    </form>
  );
};
