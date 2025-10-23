import React from "react";

type InputProps = {
  label?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  isActive?: boolean;
};

export function Input({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
  isActive,
}: InputProps) {
  const isFile = type === "file";

  return (
    <div className="flex flex-col w-full max-w-md">
      {label && <label className="text-sm text-gray-700 mb-1">{label}</label>}
      <input
        type={type}
        value={isFile ? undefined : value} // file inputs don’t use value
        onChange={onChange}
        placeholder={placeholder}
        accept={isFile ? "image/*" : undefined}
        className={`rounded-md px-4 py-2 outline-none transition bg-[#224957]
          ${error ? "border border-red-500" : ""}
          ${isActive ? "border border-sky-600" : ""}
          ${
            !error && !isActive
              ? "bg-[#133440] text-white"
              : "bg-white text-black"
          }
          ${isFile ? "mt-2 block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-emerald-500 file:text-white hover:file:bg-emerald-600" : ""}
        `}
      />
      {error && <span className="text-sm text-red-500 mt-1">{error}</span>}
    </div>
  );
}
