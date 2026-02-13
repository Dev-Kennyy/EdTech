import OneOfTwo from "@/components/icons/oneOfTwo";
import ModalHeader from "./ModalHeader";
import HandP from "@/components/ui/HandP";
import PassportIcon from "@/components/icons/PassportIcon";
import Input from "../../Inputs/Input";
import Select from "../../Inputs/Select";
import RadioGroup from "../../Inputs/RadioGroup";

export default function AddStudent() {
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
            <Input label="Surname" placeholder="Alao" type="text" />
            <Input
              label="Middle & Last Name"
              placeholder="Heritage Boluwatife"
              type="text"
            />
            <Input label="Date of Birth" placeholder="DD/MM/YYYY" type="date" />
            <Select name="Nationality" />
            <Select name="Blood Group" />
            <Select name="Class/Grade" />
            <Select name="Religion" />
            <RadioGroup
              name="gender"
              label="Gender"
              options={[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
              ]}
            />
          </div>
          <div className="flex justify-end gap-3 align-middle">
            <button className="bg-bgGray rounded-[30px] px-4 py-2 shadow">
              Cancel
            </button>
            <button className="bg-black text-white cursor-pointer rounded-[30px] px-4 py-2 shadow">
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
