import { SidebarTrigger } from "../sidebar";
import Input from "./input";

export default function Header() {
  return (
    <div className="flex justify-between items-center p-4">
      <div className="flex gap-3 items-center">
              <SidebarTrigger />
              <Input type="text" placeholder="Search students, staffs, activity ..." />
      </div>
      <div></div>
    </div>
  );
}
