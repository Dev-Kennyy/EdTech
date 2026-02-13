"use client";
import AddStudent from "@/components/icons/AddStudent";
import CreateCourse from "@/components/icons/CreateCourse";
import GenerateReport from "@/components/icons/GenerateReport";
import RecordPay from "@/components/icons/RecordPay";
import ScheduleEvent from "@/components/icons/ScheduleEvent";
import StaffMeeting from "@/components/icons/StaffMeeting";
import MiniHeading from "@/components/MiniHeading";
import { ModalType } from "@/types/modal";

export default function QuickActions({
  setActiveModal,
}: {
  setActiveModal: React.Dispatch<React.SetStateAction<ModalType | null>>;
}) {
  const modalLists = [
    {
      icon: <AddStudent />,
      title: "Add Student",
      p: "Enroll new or transfer students",
      modal: "addStudent",
    },
    {
      icon: <CreateCourse />,
      title: "Create Course",
      p: "Set up subjects & assign teachers",
      modal: "createCourse",
    },
    {
      icon: <ScheduleEvent />,
      title: "Schedule Event",
      p: "Add to academic calendar",
      modal: "scheduleEvent",
    },

    {
      icon: <StaffMeeting />,
      title: "Staff Meeting",
      p: "Notify team & book resources",
      modal: "staffMeeting",
    },
    {
      icon: <RecordPay />,
      title: "Record Payment",
      p: "Log offline fees or discounts",
      modal: "recordPayment",
    },
    {
      icon: <GenerateReport />,
      title: "Generate Report",
      p: "Export data in 1 click",
      modal: "generateReport",
    },
  ];

  return (
    <section className="w-full">
      <MiniHeading p="Quick Actions" />

      <div
        className="
          mt-4
          grid
          grid-cols-2 gap-4
        "
      >
        {modalLists.map((item, i) => (
          <div
            key={i}
            className="
               border-inputBorder
              border-[0.5px] rounded-2xl cursor-pointer pl-3 py-5 pr-16
            "
            onClick={() => setActiveModal(item.modal as ModalType)}
          >
            <p>{item.icon}</p>
            <h1 className="font-medium text-[20px]">{item.title}</h1>
            <p className="text-[12px] font-medium text-pGrayText tracking-[-4%]">
              {item.p}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
