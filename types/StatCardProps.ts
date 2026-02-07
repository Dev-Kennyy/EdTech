import { ReactNode } from "react";

export interface StatCardProps {
  p1?: string;
  h1?: string;
  value?: string | number;
  icon?: ReactNode;
  tsTrend?: number;
}
