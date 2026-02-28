import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface RecordPaymentDraft {
  student: string;
  className: string;
  paymentType: string;
  paymentMethod: string;
  amount: string;
  date: string;
  note: string;
  emailReceipt: boolean;
}

interface RecordPaymentStore {
  draft: RecordPaymentDraft;
  setDraft: (data: Partial<RecordPaymentDraft>) => void;
  clearDraft: () => void;
}

const initialState: RecordPaymentDraft = {
  student: "",
  className: "",
  paymentType: "",
  paymentMethod: "",
  amount: "",
  date: "",
  note: "",
  emailReceipt: false,
};

export const useRecordPaymentStore = create<RecordPaymentStore>()(
  persist(
    (set) => ({
      draft: initialState,
      setDraft: (data) =>
        set((state) => ({ draft: { ...state.draft, ...data } })),
      clearDraft: () => set({ draft: initialState }),
    }),
    { name: "record-payment-draft" },
  ),
);
