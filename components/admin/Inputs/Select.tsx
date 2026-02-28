"use client";

import { useState, useEffect } from "react";
import { getSchool } from "@/services/school";

interface SelectProps {
  name: string;
  placeholder?: string | number;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options?: string[]; // allow passing custom option list
}

interface SchoolData {
  classes: string[];
  departments: string[];
}

export default function Select({
  name,
  placeholder,
  value,
  onChange,
  options: propOptions,
}: SelectProps) {
  const [schoolData, setSchoolData] = useState<SchoolData | null>(null);

  useEffect(() => {
    const fetchSchoolData = async () => {
      try {
        const response = await getSchool();
        const schoolInfo = Array.isArray(response) ? response[0] : response;
        console.log("School data fetched:", schoolInfo);
        setSchoolData({
          classes: schoolInfo?.classes || [],
          departments: schoolInfo?.departments || [],
        });
      } catch (error) {
        console.error("Failed to fetch school data:", error);
      }
    };

    fetchSchoolData();
  }, []);
  const datas: Record<string, string[]> = {
    "Class/Grade": schoolData?.classes || [
      "Grade 1",
      "Grade 2",
      "Grade 3",
      "Grade 4",
      "Grade 5",
    ],
    Department: schoolData?.departments || [
      "Science",
      "Arts",
      "Commerce",
      "Sports",
      "Music",
    ],
    Relationship: ["Sibling", "Father", "Mother", "Uncle", "Aunty"],
    "Repeat Event": ["None", "Daily", "Weekly", "Monthly"],
    Term: ["First", "Second", "Third"],
    "Assign Teachers": ["Mr. John", "Ms. Sarah", "Dr. Ahmed", "Prof. Mary"],
    "Credit Hours": ["1", "2", "3", "4", "5", "6"],
    "Event Type": [
      "Academic",
      "Sports",
      "Cultural",
      "Assembly",
      "Workshop",
      "Conference",
    ],
    "Payment Type": ["Tuition", "Registration", "Library", "Lab", "Other"],
    "Payment Method": ["Cash", "Card", "Bank Transfer", "Mobile Money"],
    Nationality: [
      "Nigerian",
      "American",
      "British",
      "Canadian",
      "Australian",
      "Indian",
    ],
    "Blood Group": ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"],
    Religion: [
      "Christianity",
      "Islam",
      "Judaism",
      "Hinduism",
      "Buddhism",
      "Others",
    ],
  };

  const options = propOptions ?? datas[name] ?? [];

  return (
    <div className="mb-4 flex flex-col">
      <label className="font-medium text-pGrayText mb-1">{name}</label>
      <div>
        <select
          value={value}
          onChange={onChange}
          className="w-full px-3 py-2 rounded-xl border border-inputBorder bg-bgGray outline-none"
        >
          <option value="">{placeholder || `Select ${name}`}</option>

          {options.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
