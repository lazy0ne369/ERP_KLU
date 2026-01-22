import React, { useState } from "react";
import {
  ComputerDesktopIcon,
  AcademicCapIcon,
  PlayCircleIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ClockIcon,
  ChartBarIcon,
  BookOpenIcon,
  TrophyIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

interface Module {
  id: string;
  title: string;
  description: string;
  lessons: number;
  duration: string;
  progress: number;
  status: "completed" | "in-progress" | "locked";
}

interface Assessment {
  id: string;
  title: string;
  type: "quiz" | "mock" | "assignment";
  date: string;
  score?: number;
  maxScore: number;
  status: "completed" | "pending" | "upcoming";
}

const modules: Module[] = [
  {
    id: "1",
    title: "Aptitude - Quantitative",
    description:
      "Number systems, percentages, ratios, time & work, profit & loss",
    lessons: 25,
    duration: "12 hours",
    progress: 100,
    status: "completed",
  },
  {
    id: "2",
    title: "Aptitude - Logical Reasoning",
    description: "Puzzles, seating arrangements, blood relations, syllogisms",
    lessons: 20,
    duration: "10 hours",
    progress: 75,
    status: "in-progress",
  },
  {
    id: "3",
    title: "Aptitude - Verbal",
    description:
      "Reading comprehension, grammar, vocabulary, sentence correction",
    lessons: 18,
    duration: "8 hours",
    progress: 40,
    status: "in-progress",
  },
  {
    id: "4",
    title: "Technical - Data Structures",
    description: "Arrays, linked lists, trees, graphs, hashing",
    lessons: 30,
    duration: "15 hours",
    progress: 60,
    status: "in-progress",
  },
  {
    id: "5",
    title: "Technical - Algorithms",
    description: "Sorting, searching, dynamic programming, greedy algorithms",
    lessons: 28,
    duration: "14 hours",
    progress: 0,
    status: "locked",
  },
  {
    id: "6",
    title: "Soft Skills - Communication",
    description: "Email writing, presentation skills, group discussions",
    lessons: 15,
    duration: "6 hours",
    progress: 0,
    status: "locked",
  },
];

const assessments: Assessment[] = [
  {
    id: "1",
    title: "Quantitative Aptitude Test 1",
    type: "quiz",
    date: "2025-01-05",
    score: 42,
    maxScore: 50,
    status: "completed",
  },
  {
    id: "2",
    title: "Logical Reasoning Test 1",
    type: "quiz",
    date: "2025-01-10",
    score: 38,
    maxScore: 50,
    status: "completed",
  },
  {
    id: "3",
    title: "Mock Interview - Technical",
    type: "mock",
    date: "2025-01-12",
    score: 85,
    maxScore: 100,
    status: "completed",
  },
  {
    id: "4",
    title: "Full Length Mock Test 1",
    type: "mock",
    date: "2025-01-18",
    maxScore: 100,
    status: "pending",
  },
  {
    id: "5",
    title: "Coding Assignment 1",
    type: "assignment",
    date: "2025-01-20",
    maxScore: 100,
    status: "upcoming",
  },
];

const CRT: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "modules" | "assessments" | "practice"
  >("modules");

  const overallProgress = Math.round(
    modules.reduce((sum, m) => sum + m.progress, 0) / modules.length,
  );

  const completedModules = modules.filter(
    (m) => m.status === "completed",
  ).length;
  const completedAssessments = assessments.filter(
    (a) => a.status === "completed",
  ).length;
  const avgScore = Math.round(
    assessments
      .filter((a) => a.status === "completed" && a.score)
      .reduce((sum, a) => sum + (a.score! / a.maxScore) * 100, 0) /
      assessments.filter((a) => a.status === "completed").length || 0,
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircleIcon className="w-3.5 h-3.5 mr-1" />
            Completed
          </span>
        );
      case "in-progress":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
            <PlayCircleIcon className="w-3.5 h-3.5 mr-1" />
            In Progress
          </span>
        );
      case "locked":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
            <ClockIcon className="w-3.5 h-3.5 mr-1" />
            Locked
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
            <ClockIcon className="w-3.5 h-3.5 mr-1" />
            Pending
          </span>
        );
      case "upcoming":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">
            <CalendarIcon className="w-3.5 h-3.5 mr-1" />
            Upcoming
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Campus Recruitment Training
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Prepare for placements with comprehensive training modules
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
          <TrophyIcon className="h-5 w-5 text-white" />
          <span className="text-sm font-medium text-white">
            Batch: 2025 Placements
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <ChartBarIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Overall Progress
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {overallProgress}%
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <BookOpenIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Modules Completed
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {completedModules}/{modules.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <DocumentTextIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Assessments Done
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {completedAssessments}/{assessments.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <TrophyIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Average Score
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {avgScore}%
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
              {
                id: "modules",
                name: "Training Modules",
                icon: ComputerDesktopIcon,
              },
              {
                id: "assessments",
                name: "Assessments",
                icon: DocumentTextIcon,
              },
              { id: "practice", name: "Practice Zone", icon: AcademicCapIcon },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                <tab.icon className="h-5 w-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "modules" && (
            <div className="space-y-4">
              {modules.map((module) => (
                <div
                  key={module.id}
                  className={`p-4 rounded-xl border transition-all ${
                    module.status === "locked"
                      ? "border-gray-200 dark:border-gray-700 opacity-60"
                      : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl ${
                          module.status === "completed"
                            ? "bg-green-100 dark:bg-green-900/30"
                            : module.status === "in-progress"
                              ? "bg-blue-100 dark:bg-blue-900/30"
                              : "bg-gray-100 dark:bg-gray-700"
                        }`}
                      >
                        <ComputerDesktopIcon
                          className={`h-6 w-6 ${
                            module.status === "completed"
                              ? "text-green-600 dark:text-green-400"
                              : module.status === "in-progress"
                                ? "text-blue-600 dark:text-blue-400"
                                : "text-gray-400"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {module.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {module.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                          <span>{module.lessons} Lessons</span>
                          <span>•</span>
                          <span>{module.duration}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-32">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-500 dark:text-gray-400">
                            Progress
                          </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {module.progress}%
                          </span>
                        </div>
                        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              module.progress === 100
                                ? "bg-green-500"
                                : module.progress > 0
                                  ? "bg-blue-500"
                                  : "bg-gray-300 dark:bg-gray-600"
                            }`}
                            style={{ width: `${module.progress}%` }}
                          />
                        </div>
                      </div>
                      {getStatusBadge(module.status)}
                      {module.status !== "locked" && (
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                          {module.status === "completed"
                            ? "Review"
                            : "Continue"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "assessments" && (
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead>
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Assessment
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Score
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {assessments.map((assessment) => (
                      <tr
                        key={assessment.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                      >
                        <td className="px-4 py-4">
                          <p className="font-medium text-gray-900 dark:text-white">
                            {assessment.title}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                              assessment.type === "quiz"
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                : assessment.type === "mock"
                                  ? "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400"
                                  : "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400"
                            }`}
                          >
                            {assessment.type.charAt(0).toUpperCase() +
                              assessment.type.slice(1)}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-gray-600 dark:text-gray-300 text-sm">
                          {new Date(assessment.date).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </td>
                        <td className="px-4 py-4">
                          {assessment.score !== undefined ? (
                            <span className="font-medium text-gray-900 dark:text-white">
                              {assessment.score}/{assessment.maxScore}
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          {getStatusBadge(assessment.status)}
                        </td>
                        <td className="px-4 py-4">
                          {assessment.status === "pending" && (
                            <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                              Start
                            </button>
                          )}
                          {assessment.status === "completed" && (
                            <button className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium">
                              Review
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "practice" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: "Aptitude Practice",
                  icon: ChartBarIcon,
                  questions: 500,
                  color: "blue",
                },
                {
                  title: "Logical Reasoning",
                  icon: AcademicCapIcon,
                  questions: 400,
                  color: "purple",
                },
                {
                  title: "Verbal Ability",
                  icon: DocumentTextIcon,
                  questions: 300,
                  color: "green",
                },
                {
                  title: "Coding Problems",
                  icon: ComputerDesktopIcon,
                  questions: 250,
                  color: "orange",
                },
                {
                  title: "Mock Interviews",
                  icon: PlayCircleIcon,
                  questions: 50,
                  color: "pink",
                },
                {
                  title: "Previous Year Papers",
                  icon: BookOpenIcon,
                  questions: 100,
                  color: "teal",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`p-2 bg-${item.color}-100 dark:bg-${item.color}-900/30 rounded-lg`}
                    >
                      <item.icon
                        className={`h-6 w-6 text-${item.color}-600 dark:text-${item.color}-400`}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item.questions} Questions
                      </p>
                    </div>
                  </div>
                  <button className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm font-medium">
                    Start Practice
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CRT;
