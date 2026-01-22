import React, { useState } from "react";
import {
  ClipboardDocumentCheckIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  BookOpenIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";

interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  type: "Core" | "Elective" | "Lab" | "Open Elective";
  faculty: string;
  schedule: string;
  seats: number;
  enrolled: number;
  status: "Available" | "Waitlist" | "Full";
}

const availableCourses: Course[] = [
  {
    id: "1",
    code: "CS401",
    name: "Machine Learning",
    credits: 4,
    type: "Core",
    faculty: "Dr. Ramesh Kumar",
    schedule: "Mon, Wed 10:00-11:30",
    seats: 60,
    enrolled: 45,
    status: "Available",
  },
  {
    id: "2",
    code: "CS402",
    name: "Cloud Computing",
    credits: 3,
    type: "Elective",
    faculty: "Prof. Suresh Babu",
    schedule: "Tue, Thu 14:00-15:30",
    seats: 50,
    enrolled: 50,
    status: "Full",
  },
  {
    id: "3",
    code: "CS403",
    name: "Data Science Lab",
    credits: 2,
    type: "Lab",
    faculty: "Dr. Priya Sharma",
    schedule: "Fri 09:00-12:00",
    seats: 30,
    enrolled: 28,
    status: "Available",
  },
  {
    id: "4",
    code: "OE101",
    name: "Business Analytics",
    credits: 3,
    type: "Open Elective",
    faculty: "Dr. Venkat Rao",
    schedule: "Wed 14:00-17:00",
    seats: 40,
    enrolled: 39,
    status: "Waitlist",
  },
  {
    id: "5",
    code: "CS404",
    name: "Deep Learning",
    credits: 4,
    type: "Elective",
    faculty: "Dr. Lakshmi Devi",
    schedule: "Mon, Thu 11:00-12:30",
    seats: 45,
    enrolled: 40,
    status: "Available",
  },
];

const registeredCourses = [
  {
    id: "r1",
    code: "CS301",
    name: "Database Systems",
    credits: 4,
    type: "Core",
    faculty: "Prof. Anil Kumar",
    status: "Confirmed",
  },
  {
    id: "r2",
    code: "CS302",
    name: "Computer Networks",
    credits: 4,
    type: "Core",
    faculty: "Dr. Sunita Patel",
    status: "Confirmed",
  },
  {
    id: "r3",
    code: "CS303",
    name: "Operating Systems Lab",
    credits: 2,
    type: "Lab",
    faculty: "Mr. Ravi Teja",
    status: "Confirmed",
  },
];

const AcademicRegistration: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "register" | "registered" | "history"
  >("register");
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);

  const totalCredits = registeredCourses.reduce((sum, c) => sum + c.credits, 0);
  const selectedCredits = availableCourses
    .filter((c) => selectedCourses.includes(c.id))
    .reduce((sum, c) => sum + c.credits, 0);

  const toggleCourse = (courseId: string) => {
    setSelectedCourses((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId],
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Available":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircleIcon className="w-3.5 h-3.5 mr-1" />
            Available
          </span>
        );
      case "Waitlist":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
            <ClockIcon className="w-3.5 h-3.5 mr-1" />
            Waitlist
          </span>
        );
      case "Full":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
            <XCircleIcon className="w-3.5 h-3.5 mr-1" />
            Full
          </span>
        );
      default:
        return null;
    }
  };

  const getTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      Core: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
      Elective:
        "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
      Lab: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
      "Open Elective":
        "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400",
    };
    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colors[type]}`}
      >
        {type}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Academic Registration
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Register for courses for the upcoming semester
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <AcademicCapIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <span className="text-sm font-medium text-blue-900 dark:text-blue-300">
            Semester: Spring 2025
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <BookOpenIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Registered Credits
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {totalCredits}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Selected Credits
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {selectedCredits}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <ClipboardDocumentCheckIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Max Credits
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                24
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <ClockIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Deadline
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                Jan 15
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {[
              { id: "register", name: "Course Registration" },
              { id: "registered", name: "My Courses" },
              { id: "history", name: "Registration History" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "register" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Available Courses
                </h3>
                {selectedCourses.length > 0 && (
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Register Selected ({selectedCourses.length})
                  </button>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead>
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Select
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Course
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Credits
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Faculty
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Schedule
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Availability
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {availableCourses.map((course) => (
                      <tr
                        key={course.id}
                        className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                          selectedCourses.includes(course.id)
                            ? "bg-blue-50 dark:bg-blue-900/20"
                            : ""
                        }`}
                      >
                        <td className="px-4 py-4">
                          <input
                            type="checkbox"
                            checked={selectedCourses.includes(course.id)}
                            onChange={() => toggleCourse(course.id)}
                            disabled={course.status === "Full"}
                            className="h-4 w-4 text-blue-600 rounded border-gray-300 dark:border-gray-600 focus:ring-blue-500 disabled:opacity-50"
                          />
                        </td>
                        <td className="px-4 py-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {course.code}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {course.name}
                            </p>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          {getTypeBadge(course.type)}
                        </td>
                        <td className="px-4 py-4 text-gray-900 dark:text-white font-medium">
                          {course.credits}
                        </td>
                        <td className="px-4 py-4 text-gray-600 dark:text-gray-300 text-sm">
                          {course.faculty}
                        </td>
                        <td className="px-4 py-4 text-gray-600 dark:text-gray-300 text-sm">
                          {course.schedule}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  course.enrolled / course.seats > 0.9
                                    ? "bg-red-500"
                                    : course.enrolled / course.seats > 0.7
                                      ? "bg-yellow-500"
                                      : "bg-green-500"
                                }`}
                                style={{
                                  width: `${(course.enrolled / course.seats) * 100}%`,
                                }}
                              />
                            </div>
                            <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                              {course.enrolled}/{course.seats}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          {getStatusBadge(course.status)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "registered" && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Registered Courses - Spring 2025
              </h3>
              <div className="grid gap-4">
                {registeredCourses.map((course) => (
                  <div
                    key={course.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                        <BookOpenIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {course.code} - {course.name}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {course.faculty} • {course.credits} Credits
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getTypeBadge(course.type)}
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        <CheckCircleIcon className="w-3.5 h-3.5 mr-1" />
                        {course.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "history" && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Registration History
              </h3>
              <div className="space-y-4">
                {["Fall 2024", "Spring 2024", "Fall 2023"].map((semester) => (
                  <div
                    key={semester}
                    className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {semester}
                      </h4>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        20 Credits Registered
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["CS201", "CS202", "CS203", "MA201", "HS201"].map(
                        (code) => (
                          <span
                            key={code}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-sm"
                          >
                            {code}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AcademicRegistration;
