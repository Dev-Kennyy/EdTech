import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { staticSchool } from "@/data/staticSchool";
import Dashboard from "./icons/Dashboard";
import AcademicCap from "./icons/AcademicCap";
import Calendar from "./icons/Calendar";
import Message from "./icons/Message";
import Finance from "./icons/Finance";
import Announcement from "./icons/Announcement";
import Settings from "./icons/Settings";

const items = [
  {
    title: "Dashboard",
    url: "/admin",
    icon: Dashboard,
  },
  {
    title: "Academics",
    url: "/admin/Academics",
    icon: AcademicCap,
  },
  {
    title: "Calendar",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Message",
    url: "#",
    icon: Message,
  },

  {
    title: "Finance",
    url: "#",
    icon: Finance,
  },
  {
    title: " Announcement",
    url: "#",
    icon: Announcement,
  },
  {
    title: " Settings",
    url: "#",
    icon: Settings,
  },
];

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup className="p-5">
          <SidebarGroupLabel className="text-appPrimary text-3xl">
            {staticSchool.name}
          </SidebarGroupLabel>
          <SidebarGroupContent className="py-10">
            <SidebarMenu className="text-grayText font-small text-[22px] tracking-wider">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
