import React from "react";

interface CheckboxProps {
  id: string;
  label: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  id,
  label,
  checked,
  onChange,
}) => {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-300">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={onChange}
        className="accent-green-500"
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
};
