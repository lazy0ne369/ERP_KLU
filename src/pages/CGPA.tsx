import React, { useState } from "react";
import {
  ChartBarSquareIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  AcademicCapIcon,
  CalculatorIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";

interface SemesterGrade {
  semester: number;
  sgpa: number;
  cgpa: number;
  credits: number;
  subjects: {
    code: string;
    name: string;
    credits: number;
    grade: string;
    gradePoint: number;
  }[];
}

// Demo data - Synced with KLERP (Sohan Kumar Sahu - 2400031488)
const semesterData: SemesterGrade[] = [
  {
    semester: 1,
    sgpa: 9.38,
    cgpa: 9.38,
    credits: 26,
    subjects: [
      {
        code: "22UC0021",
        name: "Social Immersive Learning-1",
        credits: 1,
        grade: "O",
        gradePoint: 10,
      },
      {
        code: "23EC1202",
        name: "Digital Design and Computer Architecture",
        credits: 4,
        grade: "O",
        gradePoint: 10,
      },
      {
        code: "23EC1203",
        name: "Basic Electrical and Electronic Circuits",
        credits: 2,
        grade: "B+",
        gradePoint: 7,
      },
      {
        code: "23FL3058",
        name: "Japanese Language",
        credits: 3,
        grade: "O",
        gradePoint: 10,
      },
      {
        code: "23ME1103",
        name: "Design Tool Workshop",
        credits: 2,
        grade: "O",
        gradePoint: 10,
      },
      {
        code: "23MT1001",
        name: "Linear Algebra & Calculus for Engineers",
        credits: 4,
        grade: "A+",
        gradePoint: 9,
      },
      {
        code: "23SC1101",
        name: "Computational Thinking for Structured Design",
        credits: 5,
        grade: "O",
        gradePoint: 10,
      },
      {
        code: "23UC0013",
        name: "Global Logic Building Contest Practicum",
        credits: 0,
        grade: "P",
        gradePoint: 10,
      },
      {
        code: "23UC0026",
        name: "Human Values Gender Equity and Professional Ethics",
        credits: 2,
        grade: "A+",
        gradePoint: 9,
      },
    ],
  },
  {
    semester: 2,
    sgpa: 9.38,
    cgpa: 9.38,
    credits: 27,
    subjects: [
      {
        code: "24AD2001A",
        name: "Artificial Intelligence and Machine Learning",
        credits: 6,
        grade: "A+",
        gradePoint: 9,
      },
      {
        code: "24AD2103R",
        name: "Database Management Systems",
        credits: 4,
        grade: "A+",
        gradePoint: 9,
      },
      {
        code: "24CS06EF",
        name: "Embedded Autonomy - ECU Design and Realtime Control Systems",
        credits: 4,
        grade: "A+",
        gradePoint: 9,
      },
      {
        code: "24CS2101R",
        name: "Operating Systems",
        credits: 4,
        grade: "A+",
        gradePoint: 9,
      },
      {
        code: "24EC1101",
        name: "Fundamentals of IoT and Sensors",
        credits: 4,
        grade: "O",
        gradePoint: 10,
      },
      {
        code: "24IE2040",
        name: "Social Internship",
        credits: 0,
        grade: "P",
        gradePoint: 10,
      },
    ],
  },
];

const gradeScale = [
  { grade: "O", point: 10, range: "90-100" },
  { grade: "A+", point: 9, range: "80-89" },
  { grade: "A", point: 8, range: "70-79" },
  { grade: "B+", point: 7, range: "60-69" },
  { grade: "B", point: 6, range: "55-59" },
  { grade: "C", point: 5, range: "50-54" },
  { grade: "P", point: 4, range: "40-49" },
  { grade: "F", point: 0, range: "Below 40" },
];

const CGPA: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);

  const currentCGPA = semesterData[semesterData.length - 1].cgpa;
  const totalCredits = semesterData.reduce((sum, sem) => sum + sem.credits, 0);
  const highestSGPA = Math.max(...semesterData.map((s) => s.sgpa));
  const lowestSGPA = Math.min(...semesterData.map((s) => s.sgpa));

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A"))
      return "text-green-600 bg-green-50 border-green-200";
    if (grade.startsWith("B"))
      return "text-blue-600 bg-blue-50 border-blue-200";
    if (grade.startsWith("C"))
      return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-red-600 bg-red-50 border-red-200";
  };

  const renderSemesterBar = (sem: SemesterGrade) => {
    const heightPercent = (sem.sgpa / 10) * 100;
    return (
      <button
        key={sem.semester}
        onClick={() =>
          setSelectedSemester(
            selectedSemester === sem.semester ? null : sem.semester,
          )
        }
        className={`flex flex-col items-center group transition-all ${
          selectedSemester === sem.semester ? "scale-105" : ""
        }`}
      >
        <span className="text-sm font-medium text-gray-600 mb-2">
          {sem.sgpa}
        </span>
        <div className="w-12 h-32 bg-gray-100 rounded-lg overflow-hidden relative">
          <div
            className={`absolute bottom-0 w-full rounded-lg transition-all ${
              selectedSemester === sem.semester
                ? "bg-blue-600"
                : "bg-gradient-to-t from-blue-500 to-blue-400 group-hover:from-blue-600 group-hover:to-blue-500"
            }`}
            style={{ height: `${heightPercent}%` }}
          />
        </div>
        <span className="text-xs text-gray-500 mt-2">Sem {sem.semester}</span>
      </button>
    );
  };

  const selectedSemData = selectedSemester
    ? semesterData.find((s) => s.semester === selectedSemester)
    : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My CGPA</h1>
        <p className="text-gray-500 mt-1">
          View your academic performance and grade history
        </p>
      </div>

      {/* Current CGPA Card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-white/20 rounded-2xl backdrop-blur">
              <ChartBarSquareIcon className="w-12 h-12" />
            </div>
            <div>
              <p className="text-blue-100">Current CGPA</p>
              <p className="text-5xl font-bold mt-1">
                {currentCGPA.toFixed(2)}
              </p>
              <p className="text-blue-100 text-sm mt-1">Out of 10.00</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-blue-100 text-sm">Semesters</p>
              <p className="text-2xl font-bold">{semesterData.length}</p>
            </div>
            <div>
              <p className="text-blue-100 text-sm">Total Credits</p>
              <p className="text-2xl font-bold">{totalCredits}</p>
            </div>
            <div>
              <p className="text-blue-100 text-sm">Ranking</p>
              <p className="text-2xl font-bold flex items-center justify-center gap-1">
                <TrophyIcon className="w-5 h-5" /> 12
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <ArrowTrendingUpIcon className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Highest SGPA</p>
              <p className="text-xl font-bold text-gray-900">
                {highestSGPA.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-50 rounded-lg">
              <ArrowTrendingDownIcon className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Lowest SGPA</p>
              <p className="text-xl font-bold text-gray-900">
                {lowestSGPA.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <AcademicCapIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Latest SGPA</p>
              <p className="text-xl font-bold text-gray-900">
                {semesterData[semesterData.length - 1].sgpa.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <CalculatorIcon className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">% Equivalent</p>
              <p className="text-xl font-bold text-gray-900">
                {((currentCGPA - 0.5) * 10).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SGPA Chart & Grade Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SGPA Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            Semester-wise Performance
          </h2>
          <div className="flex items-end justify-around">
            {semesterData.map(renderSemesterBar)}
          </div>
          <p className="text-sm text-gray-500 text-center mt-4">
            Click on a bar to view semester details
          </p>
        </div>

        {/* Grade Scale */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Grade Scale
          </h2>
          <div className="space-y-2">
            {gradeScale.map((item) => (
              <div
                key={item.grade}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50"
              >
                <span
                  className={`px-2 py-1 rounded text-sm font-medium ${
                    item.grade.startsWith("A")
                      ? "bg-green-100 text-green-700"
                      : item.grade.startsWith("B")
                        ? "bg-blue-100 text-blue-700"
                        : item.grade.startsWith("C")
                          ? "bg-yellow-100 text-yellow-700"
                          : item.grade === "D"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.grade}
                </span>
                <span className="text-gray-600 text-sm">{item.range}</span>
                <span className="font-medium text-gray-900">{item.point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Semester Details */}
      {selectedSemData && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Semester {selectedSemData.semester} Details
              </h2>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">
                  SGPA:{" "}
                  <span className="font-bold text-gray-900">
                    {selectedSemData.sgpa}
                  </span>
                </span>
                <span className="text-sm text-gray-500">
                  Credits:{" "}
                  <span className="font-bold text-gray-900">
                    {selectedSemData.credits}
                  </span>
                </span>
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
                    Credits
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Grade
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Points
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {selectedSemData.subjects.map((subject, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {subject.code}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {subject.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 text-center">
                      {subject.credits}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getGradeColor(
                          subject.grade,
                        )}`}
                      >
                        {subject.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 text-center">
                      {subject.gradePoint}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default CGPA;
