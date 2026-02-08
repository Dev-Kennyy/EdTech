import Table from "@/components/admin/Dashboard/ActivityLog/Table";
import FourCards from "@/components/admin/Dashboard/Cards/FourCards";
import Header from "@/components/admin/Dashboard/Header";
import MainSection from "@/components/admin/Dashboard/main/MainSection";

export default function page() {
  return (
    <div className="">
      <Header />
      <FourCards />
      <MainSection />
      <br /><br />
      <Table />
    </div>
  );
}
