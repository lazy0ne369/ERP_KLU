import React, { useState } from "react";
import { Card } from "../components/ui";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const timeSlots = [
  "09:00 - 09:50",
  "10:00 - 10:50",
  "11:00 - 11:50",
  "12:00 - 12:50",
  "14:00 - 14:50",
  "15:00 - 15:50",
  "16:00 - 16:50",
  "17:00 - 17:50",
];

// Mock timetable data - Synced with KLERP (Sohan Kumar Sahu)
const timetableData: Record<
  string,
  Record<
    string,
    {
      course: string;
      faculty: string;
      room: string;
      type: "lecture" | "lab" | "tutorial";
    } | null
  >
> = {
  Monday: {
    "09:00 - 09:50": {
      course: "24CS08EF - Perception & CV",
      faculty: "Dr. Priya Sharma",
      room: "C017",
      type: "lecture",
    },
    "10:00 - 10:50": {
      course: "24SDCS02E - Full Stack Development",
      faculty: "Prof. Ramesh Kumar",
      room: "C124A",
      type: "lecture",
    },
    "11:00 - 11:50": {
      course: "24CS2204E - Cloud Infrastructure",
      faculty: "Dr. Anand Reddy",
      room: "C321B2",
      type: "lecture",
    },
    "14:00 - 14:50": {
      course: "24CS2203 - Design & Analysis of Algorithms",
      faculty: "Dr. Venkat Rao",
      room: "C208",
      type: "lecture",
    },
    "15:00 - 15:50": {
      course: "24SP2114 - Volleyball",
      faculty: "Sports Dept",
      room: "Courts",
      type: "lab",
    },
    "16:00 - 16:50": {
      course: "CRTCODL3V3 - CRT Training",
      faculty: "CRT Team",
      room: "C225",
      type: "tutorial",
    },
  },
  Tuesday: {
    "09:00 - 09:50": {
      course: "24SDCS02E - Full Stack Development",
      faculty: "Prof. Ramesh Kumar",
      room: "C124A",
      type: "lecture",
    },
    "10:00 - 10:50": {
      course: "24CS2204E - Cloud Infrastructure",
      faculty: "Dr. Anand Reddy",
      room: "C409",
      type: "lab",
    },
    "11:00 - 11:50": {
      course: "24CS2203 - Design & Analysis of Algorithms",
      faculty: "Dr. Venkat Rao",
      room: "C324A",
      type: "lecture",
    },
    "14:00 - 14:50": {
      course: "24CS2202 - Operating Systems",
      faculty: "Prof. Lakshmi Devi",
      room: "R306B",
      type: "lecture",
    },
  },
  Wednesday: {
    "09:00 - 09:50": {
      course: "24CS08EF - Perception & CV",
      faculty: "Dr. Priya Sharma",
      room: "C111",
      type: "lecture",
    },
    "10:00 - 10:50": {
      course: "24SDCS02E - Full Stack Development",
      faculty: "Prof. Ramesh Kumar",
      room: "C221B1",
      type: "lab",
    },
    "11:00 - 11:50": {
      course: "24MT2019 - Probability & Statistics",
      faculty: "Dr. Sunitha P",
      room: "C210",
      type: "lecture",
    },
    "14:00 - 14:50": {
      course: "24CS2203 - Design & Analysis of Algorithms",
      faculty: "Dr. Venkat Rao",
      room: "C324A",
      type: "lecture",
    },
    "15:00 - 15:50": {
      course: "24CS2204E - Cloud Infrastructure",
      faculty: "Dr. Anand Reddy",
      room: "C208",
      type: "lecture",
    },
  },
  Thursday: {
    "09:00 - 09:50": null,
    "10:00 - 10:50": {
      course: "24CS2203 - Design & Analysis of Algorithms",
      faculty: "Dr. Venkat Rao",
      room: "C617",
      type: "lab",
    },
    "11:00 - 11:50": {
      course: "24CS2202 - Operating Systems",
      faculty: "Prof. Lakshmi Devi",
      room: "M201",
      type: "lecture",
    },
    "14:00 - 14:50": {
      course: "24SDCS02E - Full Stack Development",
      faculty: "Prof. Ramesh Kumar",
      room: "C423",
      type: "lecture",
    },
    "16:00 - 16:50": {
      course: "23UC0014 - Extra Activity",
      faculty: "Activities Dept",
      room: "C525",
      type: "tutorial",
    },
  },
  Friday: {
    "09:00 - 09:50": {
      course: "24CS2204E - Cloud Infrastructure",
      faculty: "Dr. Anand Reddy",
      room: "C017",
      type: "lecture",
    },
    "10:00 - 10:50": {
      course: "24CS2258F - NLP",
      faculty: "Dr. Priya Sharma",
      room: "C008",
      type: "lab",
    },
    "11:00 - 11:50": {
      course: "24MT2019 - Probability & Statistics",
      faculty: "Dr. Sunitha P",
      room: "M306",
      type: "lecture",
    },
    "14:00 - 14:50": {
      course: "24CS08EF - Perception & CV",
      faculty: "Dr. Priya Sharma",
      room: "C210",
      type: "lecture",
    },
    "15:00 - 15:50": {
      course: "24CS2203 - Design & Analysis of Algorithms",
      faculty: "Dr. Venkat Rao",
      room: "C208",
      type: "lab",
    },
  },
  Saturday: {},
};

const Timetable: React.FC = () => {
  const [selectedDepartment, setSelectedDepartment] = useState("CSE");
  const [selectedSemester, setSelectedSemester] = useState(2);

  const departments = ["CSE", "ECE", "EEE", "MECH", "CIVIL"];

  const getSlotColor = (type: "lecture" | "lab" | "tutorial") => {
    switch (type) {
      case "lecture":
        return "bg-blue-50 border-blue-200 text-blue-900";
      case "lab":
        return "bg-green-50 border-green-200 text-green-900";
      case "tutorial":
        return "bg-purple-50 border-purple-200 text-purple-900";
      default:
        return "bg-gray-50 border-gray-200 text-gray-900";
    }
  };

  const getTypeLabel = (type: "lecture" | "lab" | "tutorial") => {
    switch (type) {
      case "lecture":
        return "LEC";
      case "lab":
        return "LAB";
      case "tutorial":
        return "TUT";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Timetable</h1>
          <p className="mt-1 text-sm text-gray-500">
            Weekly class schedule overview
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Department
            </label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Semester
            </label>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(Number(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={sem}>
                  Semester {sem}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-100 border border-blue-300" />
              <span className="text-sm text-gray-600">Lecture</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-100 border border-green-300" />
              <span className="text-sm text-gray-600">Lab</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-purple-100 border border-purple-300" />
              <span className="text-sm text-gray-600">Tutorial</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Timetable Grid */}
      <Card padding="none">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 w-32">
                  Time
                </th>
                {days.map((day) => (
                  <th
                    key={day}
                    className="px-4 py-3 text-center text-sm font-semibold text-gray-900"
                  >
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {timeSlots.map((timeSlot) => (
                <tr key={timeSlot} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900 bg-gray-50 border-r border-gray-200">
                    {timeSlot}
                  </td>
                  {days.map((day) => {
                    const slot = timetableData[day]?.[timeSlot];

                    return (
                      <td key={`${day}-${timeSlot}`} className="px-2 py-2">
                        {slot ? (
                          <div
                            className={`p-2 rounded-lg border ${getSlotColor(slot.type)} min-h-[70px]`}
                          >
                            <div className="flex items-start justify-between">
                              <p className="text-xs font-semibold truncate flex-1">
                                {slot.course.split(" - ")[0]}
                              </p>
                              <span
                                className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                                  slot.type === "lecture"
                                    ? "bg-blue-200 text-blue-800"
                                    : slot.type === "lab"
                                      ? "bg-green-200 text-green-800"
                                      : "bg-purple-200 text-purple-800"
                                }`}
                              >
                                {getTypeLabel(slot.type)}
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-600 mt-1 truncate">
                              {slot.course.split(" - ")[1]}
                            </p>
                            <div className="mt-1 flex items-center justify-between text-[10px] text-gray-500">
                              <span>{slot.room}</span>
                              <span className="truncate ml-1">
                                {slot.faculty.split(" ")[0]}{" "}
                                {slot.faculty.split(" ")[1]}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="min-h-[70px]" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Today's Classes</h3>
          <div className="space-y-3">
            {Object.entries(timetableData["Monday"] || {})
              .slice(0, 3)
              .map(
                ([time, slot]) =>
                  slot && (
                    <div
                      key={time}
                      className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg"
                    >
                      <div
                        className={`w-2 h-full min-h-[40px] rounded-full ${
                          slot.type === "lecture"
                            ? "bg-blue-500"
                            : slot.type === "lab"
                              ? "bg-green-500"
                              : "bg-purple-500"
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {slot.course}
                        </p>
                        <p className="text-xs text-gray-500">
                          {time} • {slot.room}
                        </p>
                      </div>
                    </div>
                  ),
              )}
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Weekly Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Total Classes</span>
              <span className="text-sm font-medium">28</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Lectures</span>
              <span className="text-sm font-medium">18</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Labs</span>
              <span className="text-sm font-medium">8</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Tutorials</span>
              <span className="text-sm font-medium">2</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              📥 Download Timetable
            </button>
            <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              🖨️ Print Timetable
            </button>
            <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              📤 Share Timetable
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Timetable;
