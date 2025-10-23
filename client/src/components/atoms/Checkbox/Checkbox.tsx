import React from "react";

interface CheckboxProps {
  id: string;
  label: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Checkbox({ id, label, checked, onChange }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="
          appearance-none h-4 w-4 rounded
          bg-[#224957] border border-white/20
          grid place-content-center
          focus:outline-none focus:ring-2 focus:ring-emerald-500/50
          checked:bg-emerald-500
        "
      />
      <span>{label}</span>
    </label>
  );
}
