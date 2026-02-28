import ModalHeader from "./ModalHeader";
import HandP from "@/components/ui/HandP";
import Input from "../../Inputs/Input";
import Select from "../../Inputs/Select";
import { ModalType } from "@/types/modal";
import TwoOfTwo from "@/components/icons/TwoOfTwo";
import { useAddStudentStore } from "@/stores/addStudent";
import { useState } from "react";
import { addStudent, AddStudentPayload } from "@/services/students";

interface AddStudent2Props {
  setActiveModal?: React.Dispatch<React.SetStateAction<ModalType | null>>;
}

export default function AddStudent2({ setActiveModal }: AddStudent2Props) {
  const { draft, setDraft, clearDraft } = useAddStudentStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    // transform draft into API shape
    const payload: AddStudentPayload = {
      surname: draft.surname,
      middleName: draft.middleName,
      lastName: draft.lastName,
      dob: draft.dob,
      nationality: draft.nationality,
      gender: draft.gender,
      religion: draft.religion,
      bloodGroup: draft.bloodGroup,
      medicalConditions: draft.medicalConditions,
      admissionDate: draft.admissionDate,
      className: draft.className,
      guardian: {
        name: draft.guardianName,
        relationship: draft.relationship,
        email: draft.email,
        phone: draft.phoneNumber,
        occupation: draft.occupation,
        address: draft.homeAddress,
      },
    };

    try {
      console.log("Submitting complete student data:", payload);
      const response = await addStudent(payload);
      console.log(response);
      clearDraft();
      setActiveModal?.(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("Add student error:", msg);
      setError(msg);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="space-y-6">
      <div className="bg-modalBg rounded-2xl p-6">
        <ModalHeader />
      </div>

      <div className="bg-modalBg rounded-2xl p-8 shadow-sm">
        <div className="flex gap-3">
          <TwoOfTwo />
          <p className="text-[20px] font-medium">Step Two</p>
        </div>
        <div className="pt-6">
          <HandP h="Guardians Details" p="Enroll new or transfer students" />
        </div>
        <div className="pt-7">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-6">
            <Input
              label="Name"
              placeholder="Alao"
              type="text"
              value={draft.guardianName}
              onChange={(e) => setDraft({ guardianName: e.target.value })}
            />
            <Select
              name="Relationship"
              value={draft.relationship}
              onChange={(e) => setDraft({ relationship: e.target.value })}
            />
            <Input
              label="Email"
              placeholder="example@gmail.com"
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ email: e.target.value })}
            />
            <Input
              label="Phone Number"
              placeholder="+234.."
              type="tel"
              value={draft.phoneNumber}
              onChange={(e) => setDraft({ phoneNumber: e.target.value })}
            />
            <Input
              label="Occupation"
              placeholder="e.g. Teacher, Engineer, etc."
              type="text"
              value={draft.occupation}
              onChange={(e) => setDraft({ occupation: e.target.value })}
            />
            <Input
              label="Home Address"
              placeholder="123 Main St, City, Country"
              type="text"
              value={draft.homeAddress}
              onChange={(e) => setDraft({ homeAddress: e.target.value })}
            />
            <div
              className="    md:col-span-2
"
            >
              <label className="font-medium text-pGrayText pb-9">
                Medical conditions (Optional)
              </label>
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
                value={draft.medicalConditions}
                onChange={(e) =>
                  setDraft({ medicalConditions: e.target.value })
                }
              />
            </div>
          </div>
          {error && <p className="text-red-500 mb-2">{error}</p>}
          <div className="flex justify-end gap-3 align-middle">
            <button
              className="bg-bgGray rounded-[30px] px-4 py-2 shadow"
              onClick={() => setActiveModal?.(null)}
            >
              Cancel
            </button>
            <button
              className="bg-black text-white cursor-pointer rounded-[30px] px-4 py-2 shadow"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Continue"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
