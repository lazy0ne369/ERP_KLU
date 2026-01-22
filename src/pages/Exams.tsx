import React, { useState } from "react";
import {
  CalendarDaysIcon,
  ClockIcon,
  MapPinIcon,
  DocumentTextIcon,
  CheckBadgeIcon,
  ExclamationCircleIcon,
  AcademicCapIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

interface Exam {
  id: number;
  code: string;
  subject: string;
  date: string;
  time: string;
  duration: string;
  venue: string;
  seatNumber: string;
  type: "mid" | "final" | "lab" | "quiz";
  status: "upcoming" | "completed" | "ongoing";
}

interface Result {
  semester: number;
  examType: string;
  subjects: {
    code: string;
    name: string;
    internal: number;
    external: number;
    total: number;
    grade: string;
    status: "pass" | "fail";
  }[];
  sgpa: number;
  publishedDate: string;
}

// Demo data - Synced with KLERP (Sohan Kumar Sahu - 2400031488)
const upcomingExams: Exam[] = [
  {
    id: 1,
    code: "24CS08EF",
    subject: "Perception and Computer Vision in Autonomous Systems",
    date: "Feb 10, 2026",
    time: "10:00 AM - 01:00 PM",
    duration: "3 hours",
    venue: "Block A, Room C017",
    seatNumber: "S-1",
    type: "mid",
    status: "upcoming",
  },
  {
    id: 2,
    code: "24MT2019",
    subject: "Probability and Statistics",
    date: "Feb 12, 2026",
    time: "10:00 AM - 01:00 PM",
    duration: "3 hours",
    venue: "Block A, Room C210",
    seatNumber: "S-7",
    type: "mid",
    status: "upcoming",
  },
  {
    id: 3,
    code: "24CS2203",
    subject: "Design and Analysis of Algorithms",
    date: "Feb 14, 2026",
    time: "02:00 PM - 05:00 PM",
    duration: "3 hours",
    venue: "Block B, Room C324A",
    seatNumber: "S-12",
    type: "mid",
    status: "upcoming",
  },
  {
    id: 4,
    code: "24CS2258F",
    subject: "Natural Language Processing",
    date: "Feb 16, 2026",
    time: "10:00 AM - 01:00 PM",
    duration: "3 hours",
    venue: "Block A, Room R609",
    seatNumber: "S-3",
    type: "mid",
    status: "upcoming",
  },
  {
    id: 5,
    code: "24CS2204E",
    subject: "Cloud Infrastructure and Services",
    date: "Feb 18, 2026",
    time: "02:00 PM - 05:00 PM",
    duration: "3 hours",
    venue: "Block B, Room C321B2",
    seatNumber: "S-2",
    type: "mid",
    status: "upcoming",
  },
];

const results: Result[] = [
  {
    semester: 3,
    examType: "End Semester",
    subjects: [
      {
        code: "CS301",
        name: "Data Structures",
        internal: 28,
        external: 72,
        total: 100,
        grade: "A+",
        status: "pass",
      },
      {
        code: "CS302",
        name: "Computer Organization",
        internal: 25,
        external: 65,
        total: 90,
        grade: "A",
        status: "pass",
      },
      {
        code: "MA301",
        name: "Discrete Mathematics",
        internal: 27,
        external: 58,
        total: 85,
        grade: "A",
        status: "pass",
      },
      {
        code: "CS303",
        name: "Database Systems",
        internal: 30,
        external: 68,
        total: 98,
        grade: "A+",
        status: "pass",
      },
      {
        code: "CS304",
        name: "Operating Systems",
        internal: 26,
        external: 60,
        total: 86,
        grade: "A",
        status: "pass",
      },
    ],
    sgpa: 9.0,
    publishedDate: "Dec 28, 2025",
  },
];

const Exams: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"schedule" | "results">(
    "schedule",
  );

  const getDaysRemaining = (dateStr: string) => {
    const examDate = new Date(dateStr);
    const today = new Date();
    const diffTime = examDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExamTypeColor = (type: Exam["type"]) => {
    switch (type) {
      case "mid":
        return "bg-blue-100 text-blue-700";
      case "final":
        return "bg-purple-100 text-purple-700";
      case "lab":
        return "bg-green-100 text-green-700";
      case "quiz":
        return "bg-orange-100 text-orange-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Examinations</h1>
          <p className="text-gray-500 mt-1">
            View exam schedule, results and performance
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border border-gray-200">
          <button
            onClick={() => setActiveTab("schedule")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === "schedule"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Exam Schedule
          </button>
          <button
            onClick={() => setActiveTab("results")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === "results"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Results
          </button>
        </div>
      </div>

      {activeTab === "schedule" ? (
        <>
          {/* Exam Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
              <div className="flex items-center justify-between">
                <CalendarDaysIcon className="w-8 h-8 opacity-80" />
                <span className="text-3xl font-bold">
                  {upcomingExams.length}
                </span>
              </div>
              <p className="mt-2 text-blue-100 text-sm">Upcoming Exams</p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <ClockIcon className="w-8 h-8 text-orange-500" />
                <span className="text-3xl font-bold text-gray-900">
                  {getDaysRemaining(upcomingExams[0]?.date || "")}
                </span>
              </div>
              <p className="mt-2 text-gray-500 text-sm">Days to Next Exam</p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <CheckBadgeIcon className="w-8 h-8 text-green-500" />
                <span className="text-3xl font-bold text-gray-900">12</span>
              </div>
              <p className="mt-2 text-gray-500 text-sm">Exams Completed</p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <ChartBarIcon className="w-8 h-8 text-purple-500" />
                <span className="text-3xl font-bold text-gray-900">9.0</span>
              </div>
              <p className="mt-2 text-gray-500 text-sm">Last SGPA</p>
            </div>
          </div>

          {/* Exam Schedule List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">
                Mid Semester Exams - Spring 2026
              </h2>
            </div>
            <div className="divide-y divide-gray-100">
              {upcomingExams.map((exam) => {
                const daysLeft = getDaysRemaining(exam.date);
                return (
                  <div
                    key={exam.id}
                    className="p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="flex flex-col items-center justify-center w-16 h-16 bg-blue-50 rounded-xl border border-blue-100">
                          <span className="text-xs text-blue-600 font-medium">
                            {exam.date.split(",")[0].split(" ")[0]}
                          </span>
                          <span className="text-2xl font-bold text-blue-700">
                            {exam.date.split(" ")[1].replace(",", "")}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-xs font-medium px-2 py-0.5 rounded ${getExamTypeColor(
                                exam.type,
                              )}`}
                            >
                              {exam.type.toUpperCase()}
                            </span>
                            <span className="text-xs text-gray-500">
                              {exam.code}
                            </span>
                          </div>
                          <h3 className="font-medium text-gray-900 mt-1">
                            {exam.subject}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <ClockIcon className="w-4 h-4" />
                              {exam.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPinIcon className="w-4 h-4" />
                              {exam.venue}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center px-4 py-2 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500">Seat No.</p>
                          <p className="font-bold text-gray-900">
                            {exam.seatNumber}
                          </p>
                        </div>
                        <div
                          className={`text-center px-4 py-2 rounded-lg ${
                            daysLeft <= 3
                              ? "bg-red-50 text-red-600"
                              : daysLeft <= 7
                                ? "bg-yellow-50 text-yellow-600"
                                : "bg-green-50 text-green-600"
                          }`}
                        >
                          <p className="text-xs">Days Left</p>
                          <p className="font-bold text-lg">{daysLeft}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200">
            <div className="flex items-start gap-4">
              <ExclamationCircleIcon className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-amber-800">
                  Exam Guidelines
                </h3>
                <ul className="text-amber-700 text-sm mt-2 space-y-1 list-disc list-inside">
                  <li>Carry your hall ticket and college ID card</li>
                  <li>Report to the venue 30 minutes before the exam</li>
                  <li>No electronic devices allowed inside the exam hall</li>
                  <li>Follow the dress code - formal attire only</li>
                </ul>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Results View */}
          {results.map((result, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm">
                      <AcademicCapIcon className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">
                        Semester {result.semester} - {result.examType}
                      </h2>
                      <p className="text-sm text-gray-500">
                        Published: {result.publishedDate}
                      </p>
                    </div>
                  </div>
                  <div className="text-center bg-white px-6 py-3 rounded-xl shadow-sm">
                    <p className="text-sm text-gray-500">SGPA</p>
                    <p className="text-3xl font-bold text-green-600">
                      {result.sgpa.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Code
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Subject
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        Internal
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        External
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        Total
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        Grade
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {result.subjects.map((subject, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {subject.code}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {subject.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 text-center">
                          {subject.internal}/30
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 text-center">
                          {subject.external}/70
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900 text-center">
                          {subject.total}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                              subject.grade.startsWith("A")
                                ? "bg-green-100 text-green-700"
                                : subject.grade.startsWith("B")
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {subject.grade}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${
                              subject.status === "pass"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            <CheckBadgeIcon className="w-4 h-4" />
                            {subject.status.toUpperCase()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default Exams;
