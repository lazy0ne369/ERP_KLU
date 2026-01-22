import React, { useState } from "react";
import {
  DocumentCheckIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  BuildingOffice2Icon,
  BookOpenIcon,
  CreditCardIcon,
  AcademicCapIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";

interface NoDueItem {
  id: string;
  department: string;
  description: string;
  status: "cleared" | "pending" | "action-required";
  remarks?: string;
  clearedOn?: string;
}

const noDueItems: NoDueItem[] = [
  {
    id: "1",
    department: "Library",
    description: "No pending books or fines",
    status: "cleared",
    clearedOn: "2025-01-10",
  },
  {
    id: "2",
    department: "Hostel",
    description: "Room clearance and dues",
    status: "cleared",
    clearedOn: "2025-01-08",
  },
  {
    id: "3",
    department: "Academics",
    description: "Course completion and grades",
    status: "cleared",
    clearedOn: "2025-01-05",
  },
  {
    id: "4",
    department: "Finance",
    description: "Fee payments and deposits",
    status: "pending",
    remarks: "Awaiting final semester fee verification",
  },
  {
    id: "5",
    department: "Lab & Equipment",
    description: "Lab equipment and materials return",
    status: "action-required",
    remarks: "Please return lab coat to Chemistry Lab",
  },
  {
    id: "6",
    department: "Sports Department",
    description: "Sports equipment and uniform",
    status: "cleared",
    clearedOn: "2025-01-03",
  },
  {
    id: "7",
    department: "IT Services",
    description: "ID card and system access",
    status: "pending",
    remarks: "Processing system deactivation",
  },
  {
    id: "8",
    department: "Placement Cell",
    description: "Placement documentation",
    status: "cleared",
    clearedOn: "2025-01-12",
  },
];

const NoDue: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"status" | "history">("status");

  const clearedCount = noDueItems.filter(
    (item) => item.status === "cleared",
  ).length;
  const pendingCount = noDueItems.filter(
    (item) => item.status === "pending",
  ).length;
  const actionCount = noDueItems.filter(
    (item) => item.status === "action-required",
  ).length;
  const progress = Math.round((clearedCount / noDueItems.length) * 100);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "cleared":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircleIcon className="w-3.5 h-3.5 mr-1" />
            Cleared
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
            <ClockIcon className="w-3.5 h-3.5 mr-1" />
            Pending
          </span>
        );
      case "action-required":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
            <XCircleIcon className="w-3.5 h-3.5 mr-1" />
            Action Required
          </span>
        );
      default:
        return null;
    }
  };

  const getDepartmentIcon = (dept: string) => {
    const icons: Record<string, React.ElementType> = {
      Library: BookOpenIcon,
      Hostel: BuildingOffice2Icon,
      Academics: AcademicCapIcon,
      Finance: CreditCardIcon,
      "Lab & Equipment": DocumentCheckIcon,
      "Sports Department": DocumentCheckIcon,
      "IT Services": DocumentCheckIcon,
      "Placement Cell": DocumentCheckIcon,
    };
    const Icon = icons[dept] || DocumentCheckIcon;
    return Icon;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            No Due Certificate
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Track your clearance status from all departments
          </p>
        </div>
        <button
          disabled={progress < 100}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors ${
            progress === 100
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
          }`}
        >
          <ArrowDownTrayIcon className="h-5 w-5" />
          Download Certificate
        </button>
      </div>

      {/* Progress Card */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">
              Overall Clearance Progress
            </h2>
            <p className="text-blue-100">
              {clearedCount} of {noDueItems.length} departments cleared
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{clearedCount}</p>
              <p className="text-sm text-blue-100">Cleared</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">{pendingCount}</p>
              <p className="text-sm text-blue-100">Pending</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">{actionCount}</p>
              <p className="text-sm text-blue-100">Action Needed</p>
            </div>
            <div className="relative w-24 h-24">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="white"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${progress * 2.51} 251`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold">{progress}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Alert */}
      {actionCount > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-start gap-3">
          <XCircleIcon className="h-6 w-6 text-red-600 dark:text-red-400 shrink-0" />
          <div>
            <h3 className="font-semibold text-red-900 dark:text-red-300">
              Action Required
            </h3>
            <p className="text-sm text-red-700 dark:text-red-400 mt-1">
              You have {actionCount} department(s) requiring your action. Please
              resolve them to complete your clearance.
            </p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {[
              { id: "status", name: "Clearance Status" },
              { id: "history", name: "History" },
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
          {activeTab === "status" && (
            <div className="space-y-4">
              {noDueItems.map((item) => {
                const Icon = getDepartmentIcon(item.department);
                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl border transition-all ${
                      item.status === "action-required"
                        ? "border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/10"
                        : item.status === "pending"
                          ? "border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/10"
                          : "border-gray-200 dark:border-gray-700"
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-xl ${
                            item.status === "cleared"
                              ? "bg-green-100 dark:bg-green-900/30"
                              : item.status === "pending"
                                ? "bg-yellow-100 dark:bg-yellow-900/30"
                                : "bg-red-100 dark:bg-red-900/30"
                          }`}
                        >
                          <Icon
                            className={`h-6 w-6 ${
                              item.status === "cleared"
                                ? "text-green-600 dark:text-green-400"
                                : item.status === "pending"
                                  ? "text-yellow-600 dark:text-yellow-400"
                                  : "text-red-600 dark:text-red-400"
                            }`}
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {item.department}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {item.description}
                          </p>
                          {item.remarks && (
                            <p className="text-sm text-orange-600 dark:text-orange-400 mt-1">
                              Note: {item.remarks}
                            </p>
                          )}
                          {item.clearedOn && (
                            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                              Cleared on{" "}
                              {new Date(item.clearedOn).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {getStatusBadge(item.status)}
                        {item.status === "action-required" && (
                          <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium">
                            Take Action
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "history" && (
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
                {noDueItems
                  .filter((item) => item.status === "cleared")
                  .sort(
                    (a, b) =>
                      new Date(b.clearedOn!).getTime() -
                      new Date(a.clearedOn!).getTime(),
                  )
                  .map((item, idx) => (
                    <div key={item.id} className="relative pl-16 pb-6">
                      <div className="absolute left-6 w-4 h-4 rounded-full bg-green-500 border-2 border-white dark:border-gray-800" />
                      <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            {item.department}
                          </h4>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {new Date(item.clearedOn!).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {item.description} - Clearance obtained
                        </p>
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

export default NoDue;
