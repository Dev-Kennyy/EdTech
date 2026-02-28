"use client";

import HandP from "@/components/ui/HandP";
import Input from "../../Inputs/Input";
import Select from "../../Inputs/Select";
import { ModalType } from "@/types/modal";
import { useCreateCourseStore } from "@/stores/createCourse";
import { useState, useEffect } from "react";
import { createCourse } from "@/services/courses";
import { getStaffs } from "@/services/staffs";

interface CreateCourseProps {
  setActiveModal?: React.Dispatch<React.SetStateAction<ModalType | null>>;
}

interface Staff {
  _id: string;
  surname: string;
  otherNames: string;
  staffType: string;
}
export default function CreateCourse({ setActiveModal }: CreateCourseProps) {
  const { draft, setDraft, clearDraft } = useCreateCourseStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [teachers, setTeachers] = useState<Staff[]>([]);
  const [fetchingTeachers, setFetchingTeachers] = useState(false);
  const date = new Date();

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        setFetchingTeachers(true);
        const staffs = await getStaffs();
        const staffsArr: Staff[] = Array.isArray(staffs) ? staffs : [];
        const teachersList = staffsArr.filter(
          (staff: Staff) => staff.staffType === "Teacher",
        );
        setTeachers(teachersList);
      } catch (err) {
        console.error("Error fetching teachers:", err);
      } finally {
        setFetchingTeachers(false);
      }
    };

    fetchTeachers();
  }, []);

  const handleSaveDraft = () => {
    console.log("Saved draft:", draft);
    setActiveModal?.(null);
  };

  const handlePublish = async () => {
    setLoading(true);
    setError(null);

    try {
      const payload = {
        courseName: draft.courseName,
        className: draft.className,
        department: draft.department,
        term: draft.term,
        teacherId: draft.teacherId,
        creditHours: draft.creditHours,
        session: date.toISOString(),
        status: "published",
      };

      const res = await createCourse(payload);
      console.log("Create course response:", res);
      clearDraft();
      setActiveModal?.(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("Publish error:", msg);
      setError(msg);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="space-y-6">
      <div className="bg-modalBg rounded-2xl p-8 shadow-sm">
        <div className="pt-4">
          <HandP h="Create New Courses" p="Enroll new or transfer students" />
        </div>
        <div className="pt-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-6">
            <Input
              label="Course Name"
              placeholder="Social Study"
              type="text"
              value={draft.courseName}
              onChange={(e) => setDraft({ courseName: e.target.value })}
            />
            <Select
              name="Class/Grade"
              value={draft.className}
              onChange={(e) => setDraft({ className: e.target.value })}
            />
            <Select
              name="Department"
              value={draft.department}
              onChange={(e) => setDraft({ department: e.target.value })}
            />
            <Select
              name="Term"
              value={draft.term}
              onChange={(e) => setDraft({ term: e.target.value })}
            />
            <div className="mb-4 flex flex-col">
              <label className="font-medium text-pGrayText mb-1">
                Assign Teachers
              </label>
              <select
                value={draft.teacherId}
                onChange={(e) => setDraft({ teacherId: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-inputBorder bg-bgGray outline-none"
              >
                <option value="">Select a teacher</option>
                {teachers.length > 0 ? (
                  teachers.map((teacher) => (
                    <option key={teacher._id} value={teacher._id}>
                      {teacher.surname} {teacher.otherNames}
                    </option>
                  ))
                ) : (
                  <option disabled>Loading teachers...</option>
                )}
              </select>
              <p className="text-xs text-gray-500 mt-2">
                {teachers.length > 0
                  ? `${teachers.length} teachers available`
                  : fetchingTeachers
                    ? "Fetching teachers..."
                    : "No teachers found"}
              </p>
            </div>
            <Input
              label="Credit Hours"
              placeholder="e.g 3"
              type="number"
              value={String(draft.creditHours)}
              onChange={(e) =>
                setDraft({ creditHours: Number(e.target.value) })
              }
            />
            <div className="md:col-span-2">
              <label className="font-medium text-pGrayText mb-3 block">
                Upload Materials
              </label>

              <div className="bg-[#F3F3F3] rounded-2xl p-6">
                <div
                  className="
        border-2 border-dashed border-gray-300
        rounded-2xl
        flex flex-col items-center justify-center
        text-center
        py-6
        cursor-pointer
        hover:border-gray-400
        transition
      "
                >
                  {/* Upload Icon */}
                  <svg
                    className="w-10 h-10 text-gray-400 mb-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 0115.9 6H16a4 4 0 010 8h-1M12 12v6m0-6l-3 3m3-3l3 3"
                    />
                  </svg>

                  <p className="text-gray-500 text-lg">
                    Drag & drop file here{" "}
                    <span className="font-medium">.ipa</span> or{" "}
                    <span className="font-medium">.apk</span>
                  </p>

                  <input type="file" className="hidden" />
                </div>
              </div>
            </div>
          </div>
          {error && <p className="text-red-500 mb-2">{error}</p>}
          <div className="flex justify-end gap-3 align-middle">
            <button
              className="bg-bgGray rounded-[30px] px-4 py-2 shadow cursor-pointer"
              onClick={handleSaveDraft}
            >
              Save as Draft
            </button>
            <button
              className="bg-black text-white cursor-pointer rounded-[30px] px-4 py-2 shadow"
              onClick={handlePublish}
              disabled={loading}
            >
              {loading ? "Publishing..." : "Publish Course"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
