"use client";
import Table from "@/components/admin/Dashboard/ActivityLog/Table";
import FourCards from "@/components/admin/Dashboard/Cards/FourCards";
import Header from "@/components/admin/Dashboard/Header";
import MainSection from "@/components/admin/Dashboard/main/MainSection";
import AddStudent from "@/components/admin/Dashboard/Modals/addStudent";
import AddStudent2 from "@/components/admin/Dashboard/Modals/addStudent2";
import CreateCourse from "@/components/admin/Dashboard/Modals/createCourse";
import Modal from "@/components/admin/Dashboard/Modals/Modal";
import RecordPayment from "@/components/admin/Dashboard/Modals/RecordPayment";
import ScheduleEvent from "@/components/admin/Dashboard/Modals/scheduleEvent";
import StaffMeeting from "@/components/admin/Dashboard/Modals/staffMeeting";
import { ModalType } from "@/types/modal";
import { useState } from "react";

export default function Page() {
  const [activeModal, setActiveModal] = useState<ModalType | null>(null);

  const renderModalContent = () => {
    switch (activeModal) {
      case "addStudent":
        return <AddStudent setActiveModal={setActiveModal} />;
      case "addStudent2":
        return <AddStudent2 setActiveModal={setActiveModal} />;
      case "createCourse":
        return <CreateCourse setActiveModal={setActiveModal} />;
      case "scheduleEvent":
        return <ScheduleEvent setActiveModal={setActiveModal} />;
      case "staffMeeting":
        return <StaffMeeting setActiveModal={setActiveModal} />;
      case "recordPayment":
        return <RecordPayment setActiveModal={setActiveModal} />;

      default:
        return null;
    }
  };

  return (
    <>
      <Header setActiveModal={setActiveModal} />
      <FourCards />
      <MainSection setActiveModal={setActiveModal} />
      <Table />

      {activeModal && (
        <>
          <Modal onClose={() => setActiveModal(null)}>
            {renderModalContent()}
          </Modal>
        </>
      )}
    </>
  );
}
