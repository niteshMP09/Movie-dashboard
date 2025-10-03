import React from "react";
import { Typography } from "../../atoms/Typography/Typography";
import { Button } from "../../atoms/Button/Button";

interface HeaderProps {
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="w-full flex justify-between items-center bg-[#022C43] px-6 py-4 shadow-md">
      <Typography variant="h2">Movie DB</Typography>
      <Button variant="outline" onClick={onLogout}>
        Logout
      </Button>
    </header>
  );
};
