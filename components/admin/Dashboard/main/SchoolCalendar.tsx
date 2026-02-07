import MiniHeading from "@/components/MiniHeading";

import React from "react";
import { MyDatePicker } from "../../DatePicker";

export default function SchoolCalendar() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <MiniHeading p="School Calendar" />
        <p className="text-appPrimary underline cursor-pointer">View All</p>
      </div>
      <div className="pt-8">
        <MyDatePicker />
      </div>
    </div>
  );
}
