import React from "react";

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  isActive?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
  isActive,
}) => {
  return (
    <div className="flex flex-col w-full max-w-md">
      {label && <label className="text-sm text-gray-700 mb-1">{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`rounded-md px-4 py-2 outline-none transition
          ${error ? "border border-red-500" : ""}
          ${isActive ? "border border-sky-600" : ""}
          ${
            !error && !isActive
              ? "bg-[#133440] text-white"
              : "bg-white text-black"
          }
        `}
      />
      {error && <span className="text-sm text-red-500 mt-1">{error}</span>}
    </div>
  );
};
