"use client";
import React from "react";

interface Props {
  children: React.ReactNode;
  onClose?: () => void;
}

export default function Modal({ children, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="
          absolute inset-0
          bg-black/30
          backdrop-blur-sm
        "
        onClick={onClose}
      />

      {/* Transparent Content Wrapper */}
      <div
        className="
          relative
          w-full
          max-w-[730px]
          mx-4
          my-6
          max-h-[calc(100vh-3.5rem)]
          overflow-y-auto
        "
      >
        {children}
      </div>
    </div>
  );
}
