import HandP from "@/components/ui/HandP";
import Input from "../../Inputs/Input";
import Select from "../../Inputs/Select";
import { ModalType } from "@/types/modal";
import { useRecordPaymentStore } from "@/stores/recordPayment";

interface AddStudent2Props {
  setActiveModal?: React.Dispatch<React.SetStateAction<ModalType | null>>;
}

export default function AddStudent2({ setActiveModal }: AddStudent2Props) {
  const { draft, setDraft, clearDraft } = useRecordPaymentStore();

  const handleContinue = async () => {
    console.log("Processing payment:", draft);
    // await api.post("/payments", draft);
    clearDraft();
    setActiveModal?.(null);
  };

  return (
    <div className="space-y-6">
      {/* <div className="bg-modalBg rounded-2xl p-6">
        <ModalHeader />
      </div> */}

      <div className="bg-modalBg rounded-2xl p-8 shadow-sm">
        {/* <div className="flex gap-3">
          <TwoOfTwo />
          <p className="text-[20px] font-medium">Step Two</p>
        </div> */}
        <div className="pt-2">
          <HandP h="Guardians Details" p="Enroll new or transfer students" />
        </div>
        <div className="pt-7">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-6">
            <Input
              label="Student"
              placeholder="Alao"
              type="text"
              value={draft.student}
              onChange={(e) => setDraft({ student: e.target.value })}
            />
            <Select
              name="Class/Grade"
              value={draft.className}
              onChange={(e) => setDraft({ className: e.target.value })}
            />
            <Select
              name="Payment Type"
              value={draft.paymentType}
              onChange={(e) => setDraft({ paymentType: e.target.value })}
            />
            <Select
              name="Payment Method"
              value={draft.paymentMethod}
              onChange={(e) => setDraft({ paymentMethod: e.target.value })}
            />
            <Input
              label="Amount"
              placeholder="₦20,000"
              type="text"
              value={draft.amount}
              onChange={(e) => setDraft({ amount: e.target.value })}
            />
            <Input
              label="Date"
              placeholder="08-12-2025"
              type="date"
              value={draft.date}
              onChange={(e) => setDraft({ date: e.target.value })}
            />

            <div
              className="md:col-span-2
"
            >
              <label className="font-medium text-pGrayText pb-9">Note </label>
              <textarea
                className="
    w-full
    p-4
    rounded-xl
    border border-inputBorder
    bg-bgGray
    outline-none
    min-h-30
    resize-none
  "
                placeholder="Any medical condition we should know about?"
                value={draft.note}
                onChange={(e) => setDraft({ note: e.target.value })}
              />
            </div>
          </div>
          <div
            className="md:col-span-2 flex  gap-2
"
          >
            <input
              type="checkbox"
              className="w-5 cursor-pointer accent-appPrimary"
              checked={draft.emailReceipt}
              onChange={(e) => setDraft({ emailReceipt: e.target.checked })}
            />
            <p>Email Receipt to guardian</p>
          </div>
          <div className="flex justify-end gap-3 align-middle">
            <button
              className="bg-bgGray rounded-[30px] px-4 py-2 shadow"
              onClick={() => setActiveModal?.(null)}
            >
              Cancel
            </button>
            <button
              className="bg-black text-white cursor-pointer rounded-[30px] px-4 py-2 shadow"
              onClick={handleContinue}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
