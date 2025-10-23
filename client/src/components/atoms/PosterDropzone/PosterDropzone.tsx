import React from "react";

type PosterDropzoneProps = {
  preview: string | null;
  onFileSelect: (file: File | null) => void;
  error?: string;
};

export function PosterDropzone({
  preview,
  onFileSelect,
  error,
}: PosterDropzoneProps) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const onClick = () => inputRef.current?.click();

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    onFileSelect(f);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0] ?? null;
    onFileSelect(f);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();

  return (
    <div className="w-full">
      <div
        onClick={onClick}
        onDrop={onDrop}
        onDragOver={onDragOver}
        className="
          relative mx-auto aspect-square max-w-sm
          rounded-md border-2 border-dashed border-white/40
          text-gray-300 bg-[#224957]
          grid place-items-center cursor-pointer
          hover:border-white/60 transition 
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
            <div className="text-2xl mb-2">⬇️</div>
            <p className="text-sm">Drop an image here</p>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onChange}
        />
      </div>
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  );
}
