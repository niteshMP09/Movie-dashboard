import { Button, Input } from "@/components/atoms";
import { FormField } from "@/components/molecules";
import React, { useState } from "react";

interface MovieFormProps {
  initialTitle?: string;
  initialYear?: number;
  initialPoster?: string;
  onSubmit: (title: string, year: number, poster: File | null) => void;
}

export function MovieForm({
  initialTitle = "",
  initialYear,
  initialPoster,
  onSubmit,
}: MovieFormProps) {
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
}
