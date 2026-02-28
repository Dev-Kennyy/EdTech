import OneOfTwo from "@/components/icons/oneOfTwo";
import ModalHeader from "./ModalHeader";
import HandP from "@/components/ui/HandP";
import PassportIcon from "@/components/icons/PassportIcon";
import Input from "../../Inputs/Input";
import Select from "../../Inputs/Select";
import RadioGroup from "../../Inputs/RadioGroup";
import { ModalType } from "@/types/modal";
import { useAddStudentStore } from "@/stores/addStudent";

interface AddStudentProps {
  setActiveModal?: React.Dispatch<React.SetStateAction<ModalType | null>>;
}

export default function AddStudent({ setActiveModal }: AddStudentProps) {
  const { draft, setDraft } = useAddStudentStore();
  return (
    <div className="space-y-6">
      <div className="bg-modalBg rounded-2xl p-6">
        <ModalHeader />
      </div>

      <div className="bg-modalBg rounded-2xl p-8 shadow-sm">
        <div className="flex gap-3">
          <OneOfTwo />
          <p className="text-[20px] font-medium">Step One</p>
        </div>
        <div className="pt-6">
          <HandP h="Student Information" p="Enroll new or transfer students" />
        </div>
        <div className="pt-7">
          <div className="flex items-center gap-3">
            <PassportIcon />
            <p className="text-appPrimary hover:underline cursor-pointer">
              Upload photo
            </p>
          </div>
          <p className="text-[14px]">
            Passport Photo (image upload, 1:1 ratio)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-6">
            <Input
              label="Surname"
              placeholder="Alao"
              type="text"
              value={draft.surname}
              onChange={(e) => setDraft({ surname: e.target.value })}
            />
            <Input
              label="Middle Name"
              placeholder="Heritage"
              type="text"
              value={draft.middleName}
              onChange={(e) => setDraft({ middleName: e.target.value })}
            />
            <Input
              label="Last Name"
              placeholder="Boluwatife"
              type="text"
              value={draft.lastName}
              onChange={(e) => setDraft({ lastName: e.target.value })}
            />
            <Input
              label="Date of Birth"
              placeholder="DD/MM/YYYY"
              type="date"
              value={draft.dob}
              onChange={(e) => setDraft({ dob: e.target.value })}
            />
            <Select
              name="Nationality"
              value={draft.nationality}
              onChange={(e) => setDraft({ nationality: e.target.value })}
            />
            <Select
              name="Blood Group"
              value={draft.bloodGroup}
              onChange={(e) => setDraft({ bloodGroup: e.target.value })}
            />
            <Input
              label="Admission Date"
              placeholder="YYYY-MM-DD"
              type="date"
              value={draft.admissionDate}
              onChange={(e) => setDraft({ admissionDate: e.target.value })}
            />
            <Select
              name="Class/Grade"
              value={draft.className}
              onChange={(e) => setDraft({ className: e.target.value })}
            />
            <Select
              name="Religion"
              value={draft.religion}
              onChange={(e) => setDraft({ religion: e.target.value })}
            />
            <RadioGroup
              name="gender"
              label="Gender"
              value={draft.gender}
              onChange={(value) => setDraft({ gender: value })}
              options={[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
              ]}
            />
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
              onClick={() => setActiveModal?.("addStudent2")}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
