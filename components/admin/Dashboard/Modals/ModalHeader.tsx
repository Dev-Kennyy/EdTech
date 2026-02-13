import React from "react";

export default function ModalHeader() {
  return (
    <div className="flex justify-between flex-wrap gap-5">
      <h2 className="text-xl font-semibold">Want to Upload bulk students?</h2>
      <button className="bg-black text-white px-4 py-2 rounded-full text-[20px] font-medium hover:opacity-90 transition cursor-pointer">
        Upload CSV
      </button>
    </div>
  );
}
