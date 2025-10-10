import React, { useState } from "react";
import { FormField } from "../../molecules/FormField/FormField";
import { Button } from "../../atoms/Button/Button";
import { Input } from "../../atoms/Input/Input";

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
        <Input
          label="Poster"
          type="file"
          onChange={(e) => setPoster(e.target.files?.[0] || null)}
        />
      </div>

      <Button type="submit" variant="primary" fullWidth>
        Save Movie
      </Button>
    </form>
  );
};
