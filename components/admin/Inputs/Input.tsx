import React from "react";

interface InputProps {
  label: string;
  placeholder?: string;
  type?: string;
  options?: { label: string; value: string }[];
}

export default function Input({
  label,
  placeholder,
  type = "text",
  options,
}: InputProps) {
    const countries = [
      { label: "Nigeria" },
      { label: "Ghana"},
      { label: "United Kingdom" },
      { label: "United States" },
    ];

  return (
    <div className="mb-4 flex flex-col">
      <label className="font-medium text-pGrayText mb-1">{label}</label>

      {type === "select" ? (
        <select
          className="
            w-full
            px-3 py-2
            rounded-xl
            border border-inputBorder
            bg-bgGray
            outline-none
          "
        >
          <option value="">{placeholder || "Select option"}</option>

          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="
            w-full
            px-3 py-2
            rounded-xl
            border border-inputBorder
            bg-bgGray
            outline-none
          "
        />
      )}
    </div>
  );
}
