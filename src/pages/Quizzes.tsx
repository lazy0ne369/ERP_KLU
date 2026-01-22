import React, { useState } from "react";
import {
  QuestionMarkCircleIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  PlayIcon,
  DocumentTextIcon,
  ChartBarIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

interface Quiz {
  id: string;
  title: string;
  course: string;
  courseCode: string;
  questions: number;
  duration: number;
  totalMarks: number;
  dueDate: string;
  status: "upcoming" | "active" | "completed" | "missed";
  score?: number;
  attempts?: number;
  maxAttempts: number;
}

const quizzes: Quiz[] = [
  {
    id: "1",
    title: "Quiz 1: Database Fundamentals",
    course: "Database Systems",
    courseCode: "CS301",
    questions: 20,
    duration: 30,
    totalMarks: 20,
    dueDate: "2025-01-20",
    status: "active",
    attempts: 0,
    maxAttempts: 2,
  },
  {
    id: "2",
    title: "Quiz 2: SQL Queries",
    course: "Database Systems",
    courseCode: "CS301",
    questions: 25,
    duration: 45,
    totalMarks: 25,
    dueDate: "2025-01-25",
    status: "upcoming",
    attempts: 0,
    maxAttempts: 1,
  },
  {
    id: "3",
    title: "Quiz 1: OSI Model",
    course: "Computer Networks",
    courseCode: "CS302",
    questions: 15,
    duration: 20,
    totalMarks: 15,
    dueDate: "2025-01-10",
    status: "completed",
    score: 13,
    attempts: 1,
    maxAttempts: 2,
  },
  {
    id: "4",
    title: "Quiz 2: TCP/IP Protocol",
    course: "Computer Networks",
    courseCode: "CS302",
    questions: 20,
    duration: 30,
    totalMarks: 20,
    dueDate: "2025-01-05",
    status: "completed",
    score: 18,
    attempts: 2,
    maxAttempts: 2,
  },
  {
    id: "5",
    title: "Quiz 1: Process Management",
    course: "Operating Systems",
    courseCode: "CS303",
    questions: 15,
    duration: 25,
    totalMarks: 15,
    dueDate: "2025-01-08",
    status: "missed",
    attempts: 0,
    maxAttempts: 1,
  },
];

const Quizzes: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"all" | "active" | "completed">(
    "all",
  );
  const [selectedCourse, setSelectedCourse] = useState<string>("all");

  const courses = [...new Set(quizzes.map((q) => q.courseCode))];

  const filteredQuizzes = quizzes.filter((quiz) => {
    if (selectedCourse !== "all" && quiz.courseCode !== selectedCourse)
      return false;
    if (activeTab === "active")
      return quiz.status === "active" || quiz.status === "upcoming";
    if (activeTab === "completed")
      return quiz.status === "completed" || quiz.status === "missed";
    return true;
  });

  const stats = {
    total: quizzes.length,
    completed: quizzes.filter((q) => q.status === "completed").length,
    pending: quizzes.filter(
      (q) => q.status === "active" || q.status === "upcoming",
    ).length,
    avgScore: Math.round(
      quizzes
        .filter((q) => q.status === "completed" && q.score)
        .reduce((sum, q) => sum + (q.score! / q.totalMarks) * 100, 0) /
        quizzes.filter((q) => q.status === "completed").length || 0,
    ),
  };

  const getStatusBadge = (quiz: Quiz) => {
    switch (quiz.status) {
      case "active":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            <PlayIcon className="w-3.5 h-3.5 mr-1" />
            Active
          </span>
        );
      case "upcoming":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
            <ClockIcon className="w-3.5 h-3.5 mr-1" />
            Upcoming
          </span>
        );
      case "completed":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
            <CheckCircleIcon className="w-3.5 h-3.5 mr-1" />
            Completed
          </span>
        );
      case "missed":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
            <XCircleIcon className="w-3.5 h-3.5 mr-1" />
            Missed
          </span>
        );
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Quizzes
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Take quizzes and view your performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <DocumentTextIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Quizzes
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {stats.total}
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
                Completed
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {stats.completed}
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
                Pending
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {stats.pending}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <ChartBarIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Average Score
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {stats.avgScore}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            {[
              { id: "all", name: "All Quizzes" },
              { id: "active", name: "Active/Upcoming" },
              { id: "completed", name: "Completed" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Courses</option>
            {courses.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
        </div>

        {/* Quiz List */}
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredQuizzes.length === 0 ? (
            <div className="p-8 text-center">
              <QuestionMarkCircleIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                No quizzes found
              </p>
            </div>
          ) : (
            filteredQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-xl ${
                        quiz.status === "active"
                          ? "bg-green-100 dark:bg-green-900/30"
                          : quiz.status === "upcoming"
                            ? "bg-blue-100 dark:bg-blue-900/30"
                            : quiz.status === "completed"
                              ? "bg-gray-100 dark:bg-gray-700"
                              : "bg-red-100 dark:bg-red-900/30"
                      }`}
                    >
                      <QuestionMarkCircleIcon
                        className={`h-6 w-6 ${
                          quiz.status === "active"
                            ? "text-green-600 dark:text-green-400"
                            : quiz.status === "upcoming"
                              ? "text-blue-600 dark:text-blue-400"
                              : quiz.status === "completed"
                                ? "text-gray-600 dark:text-gray-400"
                                : "text-red-600 dark:text-red-400"
                        }`}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {quiz.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {quiz.courseCode} - {quiz.course}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <DocumentTextIcon className="h-4 w-4" />
                          {quiz.questions} Questions
                        </span>
                        <span className="flex items-center gap-1">
                          <ClockIcon className="h-4 w-4" />
                          {quiz.duration} mins
                        </span>
                        <span className="flex items-center gap-1">
                          <CalendarIcon className="h-4 w-4" />
                          Due: {formatDate(quiz.dueDate)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      {getStatusBadge(quiz)}
                      {quiz.status === "completed" &&
                        quiz.score !== undefined && (
                          <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                            Score: {quiz.score}/{quiz.totalMarks} (
                            {Math.round((quiz.score / quiz.totalMarks) * 100)}%)
                          </p>
                        )}
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Attempts: {quiz.attempts}/{quiz.maxAttempts}
                      </p>
                    </div>

                    {quiz.status === "active" &&
                      quiz.attempts! < quiz.maxAttempts && (
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2">
                          <PlayIcon className="h-4 w-4" />
                          Start Quiz
                        </button>
                      )}
                    {quiz.status === "completed" && (
                      <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium">
                        View Results
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Quizzes;
