import React from "react";
import QuickActions from "./QuickActions";
import SchoolCalendar from "./SchoolCalendar";

import { ModalType } from "@/types/modal";

export default function MainSection({
  setActiveModal,
}: {
  setActiveModal: React.Dispatch<React.SetStateAction<ModalType | null>>;
}) {
  return (
    <div className="flex gap-9 pt-9 max-w-[95%] m-auto justify-center lg:justify-normal flex-wrap px- 5 lg:flex-nowrap">
      <div>
        <QuickActions setActiveModal={setActiveModal} />
      </div>
      <div>
        <SchoolCalendar />
      </div>
    </div>
  );
}
