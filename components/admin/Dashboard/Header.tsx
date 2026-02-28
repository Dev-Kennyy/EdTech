import { ModalType } from "@/types/modal";
import AddNew from "@/components/icons/AddNew";
import GreenBtn from "@/components/ui/greenBtn";

interface HeaderProps {
  setActiveModal?: React.Dispatch<React.SetStateAction<ModalType | null>>;
}

export default function Header({ setActiveModal }: HeaderProps) {
  return (
    <div className="flex justify-between items-center p-5 flex-wrap gap-4 md:gap-5">
      <div>
        <h1 className="text-[32px] font-semibold">
          Welcome back,
          <span className="text-appPrimary pl-2">{"Alao Heritage"}</span>
        </h1>
        <p className="text-pGrayText text-[20px] font-medium">
          Here’s what’s happening at Premier college today.
        </p>
      </div>
      <div>
        <GreenBtn
          icon={<AddNew />}
          text="Enroll new student"
          onClick={() => setActiveModal?.("addStudent")}
        />
      </div>
    </div>
  );
}
