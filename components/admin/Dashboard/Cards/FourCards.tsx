import React from "react";
import StatCard from "./StatCard";
import TwoStaffs from "@/components/icons/TwoStaffs";
import Staffs from "@/components/icons/Staffs";
import MoneyJar from "@/components/icons/MoneyJar";
import Trend from "@/components/icons/Trend";

export interface StatData {
  totalStudents: number;
  tsTrend: number;
  totalStaff: number;
  staffTrend: number;
  todayRevenue: number | string;
  tRTrend: number;
  averageGrade: number | string;
  avgTrend: number;
}

const statData: StatData = {
  totalStudents: 1247,
  tsTrend: 5.4,
  totalStaff: 46,
  staffTrend: -2,
  todayRevenue: "46M",
  tRTrend: 12,
  averageGrade: "87.5%",
  avgTrend: 12,
};

export default function FourCards() {
  return (
    <section className="w-full px-9">
      <div
        className="
          grid
          grid-cols-2
          gap-4
          sm:grid-cols-2 sm:gap-5
          lg:grid-cols-4 lg:gap-6
        "
      >
        <StatCard
          p1="Total Students"
          value={statData.totalStudents}
          icon={<TwoStaffs />}
          tsTrend={statData.tsTrend}
        />

        <StatCard
          p1="Staff Present"
          value={statData.totalStaff}
          icon={<Staffs />}
          tsTrend={statData.staffTrend}
        />

        <StatCard
          p1="Today's Revenue"
          value={statData.todayRevenue}
          icon={<MoneyJar />}
          tsTrend={statData.tRTrend}
        />

        <StatCard
          p1="Average Grade"
          value={statData.averageGrade}
          icon={<Trend />}
          tsTrend={statData.avgTrend}
        />
      </div>
    </section>
  );
}
