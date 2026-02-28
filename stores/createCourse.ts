import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CreateCourseDraft {
  courseName: string;
  className: string;
  department: string;
  term: string;
  teacherId: string; // Store teacher ID instead of name
  creditHours: number;
  material: File | null;
}

interface CreateCourseStore {
  draft: CreateCourseDraft;
  setDraft: (data: Partial<CreateCourseDraft>) => void;
  clearDraft: () => void;
}

const initialState: CreateCourseDraft = {
  courseName: "",
  className: "",
  department: "",
  term: "",
  teacherId: "",
  creditHours: 0,
  material: null,
};

export const useCreateCourseStore = create<CreateCourseStore>()(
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
      name: "create-course-draft",
    },
  ),
);
