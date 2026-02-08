import DownArrow from "@/components/icons/DownArrow";
import UpArrow from "@/components/icons/UpArrow";
import { StatCardProps } from "@/types/StatCardProps";

export default function StatCard({
  p1,
  icon,
  h1,
  value,
  tsTrend,
}: StatCardProps) {
  return (
    <div className="p-3  border-[0.5px] border-inputBorder rounded-2xl">
      <div className="flex justify-between">
        <p className="text-[16px] text-grayText font-medium">{p1}</p>
        <p>{icon}</p>
      </div>
      <h1 className="pt-2 text font-semibold text-[24px]">{value}</h1>
      <div className="pt-2">
        {tsTrend && tsTrend > 0 ? (
          <div className="text-appPrimary text-[12px] font-medium flex items-center">
            <UpArrow /> {tsTrend} % <span className="text-grayText pl-2">vs yesterday</span>
          </div>
        ) : (
          <div className="text-appRed text-[12px] font-medium flex items-center">
            <DownArrow /> {tsTrend} % <span className="text-grayText pl-2">vs yesterday</span>
          </div>
        )} 
      </div>
    </div>
  );
}
