import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ScheduleEventDraft {
  eventTitle: string;
  eventType: string;
  date: string;
  time: string;
  attendees: string; // comma-separated list, will convert to array
  repeat: "None" | "Daily" | "Weekly" | "Monthly";
  venueType: "Physical" | "Virtual";
  physicalVenue: string;
  virtualLink: string;
  status: "draft" | "published";
}

interface ScheduleEventStore {
  draft: ScheduleEventDraft;
  setDraft: (data: Partial<ScheduleEventDraft>) => void;
  clearDraft: () => void;
}

const initialState: ScheduleEventDraft = {
  eventTitle: "",
  eventType: "",
  date: "",
  time: "",
  attendees: "",
  repeat: "None",
  venueType: "Physical",
  physicalVenue: "",
  virtualLink: "",
  status: "draft",
};

export const useScheduleEventStore = create<ScheduleEventStore>()(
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
      name: "schedule-event-draft",
    },
  ),
);
