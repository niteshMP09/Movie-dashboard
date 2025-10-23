import { Button } from "@/components/atoms";
import { FormField } from "@/components/molecules";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

interface MovieFormProps {
  initialTitle?: string;
  initialYear?: number;
  initialPoster?: string;
  onSubmit: (title: string, year: number, poster: File | null) => void;
  submitting?: boolean;
}

export function MovieForm({
  initialTitle = "",
  initialYear,
  initialPoster,
  onSubmit,
  submitting,
}: MovieFormProps) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(initialTitle);
  const [year, setYear] = useState(initialYear?.toString() || "");
  const [poster, setPoster] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(initialPoster || null);

  useEffect(() => {
    setTitle(initialTitle);
  }, [initialTitle]);

  useEffect(() => {
    setYear(initialYear ? String(initialYear) : "");
  }, [initialYear]);

  useEffect(() => {
    setPreview(initialPoster || null);
    setPoster(null);
  }, [initialPoster]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFile = (file: File | null) => {
    setPoster(file);
    setPreview(file ? URL.createObjectURL(file) : initialPoster || null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(title.trim(), parseInt(year, 10), poster);
  };

  return (
    <>
      <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-16 md:ml-20">
        Edit
      </h1>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
      >
        <div className="w-full">
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const f = e.dataTransfer.files?.[0] ?? null;
              handleFile(f);
            }}
            className="
            relative mx-auto aspect-square max-w-sm
            rounded-md border-2 border-dashed border-white/40
            bg-[#224957] text-gray-300 grid place-items-center
            cursor-pointer hover:border-white/60 transition
          "
          >
            {preview ? (
              <img
                src={preview}
                alt="Poster preview"
                className="h-full w-full object-cover rounded-md"
              />
            ) : (
              <div className="text-center px-6">
                <div className="text-2xl mb-2">⬆️</div>
                <p className="text-sm">Click or drop to upload poster</p>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
            />
          </div>
        </div>

        <div className="max-w-md w-full">
          <FormField
            label="Title"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <div className="mt-4">
            <FormField
              label="Publishing year"
              placeholder="Publishing year"
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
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
              {submitting ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </div>
      </form>
    </>
  );
}
