"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { Bell, ChevronDown, Search, Settings, LogOut } from "lucide-react";
import { SidebarTrigger } from "../ui/sidebar";

export default function Header() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full h-16 md:h-20 bg-white border-b">
      <div className="h-full px-4 md:px-6 flex items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-3 flex-1">
          <SidebarTrigger />

          {/* Desktop search */}
          <div className="relative hidden md:block w-full max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search students, staffs, activity ..."
              className="w-full pl-12 pr-4 py-3 rounded-full bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        {/* Mobile search */}
        <button
          type="button"
          className="md:hidden p-2 rounded-full hover:bg-gray-100"
        >
          <Search size={20} className="text-gray-600" />
        </button>

        {/* Right */}
        <div className="flex items-center gap-4 md:gap-6">
          {/* Notification */}
          <button type="button" className="relative">
            <Bell className="text-gray-600" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />
          </button>

          {/* User dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
              className="flex items-center gap-2 md:gap-3"
            >
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gray-200 overflow-hidden">
                <Image
                  src="/Frame 38.png"
                  alt="User avatar"
                  width={40}
                  height={40}
                />
              </div>

              <div className="hidden md:block leading-tight text-left">
                <p className="text-sm font-medium">Alao Heritage</p>
                <p className="text-xs text-gray-500">School Admin</p>
              </div>

              <ChevronDown
                size={16}
                className="hidden md:block text-gray-500"
              />
            </button>

            {open && (
              <div className="absolute right-0 mt-3 w-48 rounded-2xl bg-white border shadow-lg p-2 z-50">
                <button
                  type="button"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-100 text-sm"
                >
                  <Settings size={18} />
                  Settings
                </button>

                <button
                  type="button"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-100 text-sm text-red-600"
                >
                  <LogOut size={18} />
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
