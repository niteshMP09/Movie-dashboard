import React from "react";
import { Typography } from "../../atoms/Typography/Typography";
import { Button } from "../../atoms/Button/Button";

interface MovieCardProps {
  title: string;
  year: number;
  posterUrl: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  title,
  year,
  posterUrl,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="bg-[#034358] rounded-lg shadow-md overflow-hidden flex flex-col">
      <img src={posterUrl} alt={title} className="h-48 w-full object-cover" />
      <div className="p-4 flex flex-col gap-2">
        <Typography variant="h3">{title}</Typography>
        <Typography variant="caption">{year}</Typography>
        <div className="flex gap-2 mt-2">
          <Button variant="secondary" onClick={onEdit}>
            Edit
          </Button>
          <Button variant="outline" onClick={onDelete}>
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};
