import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface StaffMeetingDraft {
  eventTitle: string;
  eventType: string;
  date: string;
  time: string;
  // attendees is not editable; we will always send staff only
  attendees: string;
  repeat: "None" | "Daily" | "Weekly" | "Monthly";
  venueType: "Physical" | "Virtual";
  physicalVenue: string;
  virtualLink: string;
  status: "draft" | "published";
}

interface StaffMeetingStore {
  draft: StaffMeetingDraft;
  setDraft: (data: Partial<StaffMeetingDraft>) => void;
  clearDraft: () => void;
}

const initialState: StaffMeetingDraft = {
  eventTitle: "",
  eventType: "",
  date: "",
  time: "",
  attendees: "Staffs",
  repeat: "None",
  venueType: "Physical",
  physicalVenue: "",
  virtualLink: "",
  status: "draft",
};

export const useStaffMeetingStore = create<StaffMeetingStore>()(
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
      name: "staff-meeting-draft",
    },
  ),
);
