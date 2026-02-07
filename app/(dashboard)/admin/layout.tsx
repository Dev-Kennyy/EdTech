import { SidebarProvider } from "@/components/ui/sidebar";
import Header from "@/components/admin/header";
import { AppSidebar } from "@/components/app-sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className={`${" "} antialiased flex w-screen min-h-screen`}>
        <AppSidebar />

        <main className="flex-1">
          <Header />
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
