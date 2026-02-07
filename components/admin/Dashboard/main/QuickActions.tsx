import AddStudent from "@/components/icons/AddStudent";
import CreateCourse from "@/components/icons/CreateCourse";
import GenerateReport from "@/components/icons/GenerateReport";
import RecordPay from "@/components/icons/RecordPay";
import ScheduleEvent from "@/components/icons/ScheduleEvent";
import StaffMeeting from "@/components/icons/StaffMeeting";
import MiniHeading from "@/components/MiniHeading";
import React from "react";

export default function QuickActions() {
  const modalLists = [
    {
      icon: <AddStudent />,
      title: "Add Student",
      p: "Enroll new or transfer students",
    },
    {
      icon: <CreateCourse />,
      title: "Create Course",
      p: "Set up subjects & assign teachers",
    },
    {
      icon: <ScheduleEvent />,
      title: "Schedule Event",
      p: "Add to academic calendar",
    },

    {
      icon: <StaffMeeting />,
      title: "Staff Meeting",
      p: "Notify team & book resources",
    },
    {
      icon: <RecordPay />,
      title: "Record Payment",
      p: "Log offline fees or discounts",
    },
    {
      icon: <GenerateReport />,
      title: "Generate Report",
      p: "Export data in 1 click",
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
          >
                <p>{item.icon}</p>
                <h1 className="font-medium text-[20px]">{item.title}</h1>
                <p className="text-[12px] font-medium text-pGrayText tracking-[-4%]">{item.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
