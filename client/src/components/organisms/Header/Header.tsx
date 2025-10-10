import React from "react";
import { Typography } from "../../atoms/Typography/Typography";
import { Button } from "../../atoms/Button/Button";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  const navigate = useNavigate();

  return (
    <header className="w-full flex justify-between items-center bg-[#022C43] px-6 py-4 shadow-md">
      <Typography variant="h2">Movie DB</Typography>
      <div className="flex gap-4">
        <Button variant="outline" onClick={() => navigate("/movies/create")}>
          Create Movie
        </Button>
        <Button variant="outline" onClick={onLogout}>
          Logout
        </Button>
      </div>
    </header>
  );
};
