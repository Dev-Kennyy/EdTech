import React from "react";
import QuickActions from "./QuickActions";
import SchoolCalendar from "./SchoolCalendar";

export default function MainSection() {
  return (
    <div className="flex gap-9 flex-wrap pt-9 sm:px-10 px-5 justify-center md:justify-start lg :flex-nowrap">
      <div>
        <QuickActions />
      </div>
      <div>
        <SchoolCalendar />
      </div>
    </div>
  );
}
