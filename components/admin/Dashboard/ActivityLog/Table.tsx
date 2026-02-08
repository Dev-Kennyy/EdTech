import Image from "next/image";
import Title from "./Title";

type Activity = {
  id: number;
  role: string;
  date: string;
  category: "Enrollment";
  action: string;
  note: string;
};

const activities: Activity[] = Array.from({ length: 2 }).map((_, i) => ({
  id: i,
  role: "Teacher: Alao Heritage",
  date: "Tuesday 12, August 2025",
  category: "Enrollment",
  action: "Registered 12 new students (...)",
  note: "Junior & Secondary School, Term 3 2025",
}));

export default function Table() {
  return (
    <div className="px-5 my-9">
      <Title />

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 my-6">
        <div className="flex items-center gap-2 border rounded-full px-4 py-2 w-[320px] bg-white">
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>

          <input
            type="text"
            placeholder="Search students, staffs, activity ..."
            className="w-full outline-none text-sm bg-transparent"
          />
        </div>

        <select className="border rounded-full px-4 py-2 text-sm bg-white">
          <option>Date</option>
        </select>

        <select className="border rounded-full px-4 py-2 text-sm bg-white">
          <option>Category</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-xl">
        <table className="w-full text-sm border ">
          <thead>
            <tr className="text-left text-gray-600 border-b px-5">
              <th className="py-4">Role</th>
              <th className="py-4">Date</th>
              <th className="py-4">Category</th>
              <th className="py-4">Action</th>
              <th className="py-4">Note</th>
            </tr>
          </thead>

          <tbody>
            {activities.map((item) => (
              <tr key={item.id} className="border-b last:border-b-0">
                <td className="py-4 text-[12px]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs">
                      <Image width={32} height={32} src="/Frame 38.png" alt="User" />
                    </div>
                    <span className="">
                      Teacher:{" "}
                      <span className="font-semibold">Alao Heritage</span>
                    </span>
                  </div>
                </td>

                <td className="py-4 text-[12px]">{item.date}</td>

                <td className="py-4 text-[12px]">
                  <span className="bg-lightPrimary text-black px-3 py-1 rounded-full text-xs border shadow">
                    {item.category}
                  </span>
                </td>

                <td className="py-4 text-[12px] text-gray-800">{item.action}</td>

                <td className="py-4 text-[12px] text-gray-700">{item.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
