import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface StudentDraft {
  // Step 1: Student Information
  photo: File | null;
  surname: string;
  middleName: string;
  lastName: string;
  dob: string;
  nationality: string;
  bloodGroup: string;
  className: string;
  religion: string;
  gender: string;
  medicalConditions: string;
  admissionDate: string;

  // Step 2: Guardian Details
  guardianName: string;
  relationship: string;
  email: string;
  phoneNumber: string;
  occupation: string;
  homeAddress: string;
  specialNote: string;
}

interface AddStudentStore {
  draft: StudentDraft;
  setDraft: (data: Partial<StudentDraft>) => void;
  clearDraft: () => void;
}

const initialState: StudentDraft = {
  photo: null,
  surname: "",
  middleName: "",
  lastName: "",
  dob: "",
  nationality: "",
  bloodGroup: "",
  className: "",
  religion: "",
  gender: "",
  medicalConditions: "",
  admissionDate: "",

  guardianName: "",
  relationship: "",
  email: "",
  phoneNumber: "",
  occupation: "",
  homeAddress: "",
  specialNote: "",
};

export const useAddStudentStore = create<AddStudentStore>()(
  persist(
    (set) => ({
      draft: initialState,

      setDraft: (data) =>
        set((state) => ({
          draft: { ...state.draft, ...data },
        })),

      clearDraft: () => set({ draft: initialState }),
    }),
    {
      name: "add-student-draft",
    },
  ),
);
