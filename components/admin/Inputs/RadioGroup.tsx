import React, { useState } from "react";

type RadioOption = { label: string; value: string };

interface RadioGroupProps {
  name: string;
  label?: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export default function RadioGroup({
  name,
  label,
  options,
  value,
  onChange,
  className,
}: RadioGroupProps) {
  const [internalValue, setInternalValue] = useState<string>(value ?? "");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    if (onChange) onChange(val);
    if (value === undefined) setInternalValue(val);
  }

  return (
    <div className={`mb-4 flex flex-col ${className ?? ""}`}>
      {label && (
        <label className="font-medium text-pGrayText mb-3">{label}</label>
      )}

      <div className="flex gap-6">
        {options.map((opt) => (
          <div key={opt.value} className="flex items-center gap-2">
            <input
              type="radio"
              id={`${name}-${opt.value}`}
              name={name}
              value={opt.value}
              checked={
                value !== undefined
                  ? value === opt.value
                  : internalValue === opt.value
              }
              onChange={handleChange}
              className="w-4 h-4 cursor-pointer accent-appPrimary"
            />
            <label
              htmlFor={`${name}-${opt.value}`}
              className="cursor-pointer text-pGrayText"
            >
              {opt.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
