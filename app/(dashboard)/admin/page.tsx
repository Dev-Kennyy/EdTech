"use client";
import Table from "@/components/admin/Dashboard/ActivityLog/Table";
import FourCards from "@/components/admin/Dashboard/Cards/FourCards";
import Header from "@/components/admin/Dashboard/Header";
import MainSection from "@/components/admin/Dashboard/main/MainSection";
import AddStudent from "@/components/admin/Dashboard/Modals/addStudent";
import Modal from "@/components/admin/Dashboard/Modals/Modal";
import ModalHeader from "@/components/admin/Dashboard/Modals/ModalHeader";
import { ModalType } from "@/types/modal";
import { useState } from "react";

export default function Page() {
  const [activeModal, setActiveModal] = useState<ModalType | null>(null);

  const renderModalContent = () => {
    switch (activeModal) {
      case "addStudent":
        return <AddStudent />;

      default:
        return null;
    }
  };

  return (
    <>
      <Header />
      <FourCards />
      <MainSection activeModal={activeModal} setActiveModal={setActiveModal} />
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
