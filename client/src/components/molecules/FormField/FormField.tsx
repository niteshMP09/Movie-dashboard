import React from "react";
import { Typography } from "../../atoms/Typography/Typography";
import { Input } from "../../atoms/Input/Input";

interface FormFieldProps {
  label: string;
  placeholder?: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

export function FormField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <Typography variant="caption" className="text-white">
        {label}
      </Typography>
      <Input
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={onChange}
        error={error}
        isActive={!!value}
      />
    </div>
  );
}
