import React from "react";

interface SelectProps {
  name: string;
}

export default function Select({ name }: SelectProps) {
  const datas: Record<string, string[]> = {
    Nationality: [
      "Nigeria",
      "Togo",
      "Ghana",
      "United Kingdom",
      "United States",
    ],
    "Blood Group": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    "Class/Grade": ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5"],
    Religion: ["Christianity", "Islam", "Hinduism", "Buddhism", "Other"],
  };

  const options = datas[name] || [];

  return (
    <div className="mb-4 flex flex-col">
      <label className="font-medium text-pGrayText mb-1">{name}</label>

      <select
        name={name}
        id={name}
        className="
          w-full
          px-3 py-2
          rounded-xl
          border border-inputBorder
          bg-bgGray
          outline-none
        "
      >
        <option value="">Select {name}</option>

        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
