import React, { useState } from "react";
import {
  ChatBubbleLeftRightIcon,
  StarIcon,
  CheckCircleIcon,
  ClockIcon,
  AcademicCapIcon,
  BuildingOffice2Icon,
  ComputerDesktopIcon,
  UserGroupIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid";

interface FeedbackCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

interface SubmittedFeedback {
  id: string;
  category: string;
  subject: string;
  date: string;
  status: "submitted" | "reviewed" | "resolved";
  response?: string;
}

const categories: FeedbackCategory[] = [
  {
    id: "1",
    name: "Faculty Feedback",
    description: "Share feedback about faculty members and teaching quality",
    icon: AcademicCapIcon,
    color: "blue",
  },
  {
    id: "2",
    name: "Infrastructure",
    description: "Report issues or suggestions about campus facilities",
    icon: BuildingOffice2Icon,
    color: "purple",
  },
  {
    id: "3",
    name: "IT Services",
    description: "Feedback on ERP, WiFi, and technical services",
    icon: ComputerDesktopIcon,
    color: "green",
  },
  {
    id: "4",
    name: "Student Services",
    description: "Administrative services, hostel, transport feedback",
    icon: UserGroupIcon,
    color: "orange",
  },
];

const submittedFeedbacks: SubmittedFeedback[] = [
  {
    id: "1",
    category: "IT Services",
    subject: "WiFi connectivity issues in Block C",
    date: "2025-01-10",
    status: "resolved",
    response: "WiFi router has been replaced. Please check and confirm.",
  },
  {
    id: "2",
    category: "Infrastructure",
    subject: "AC not working in Room 305",
    date: "2025-01-12",
    status: "reviewed",
  },
  {
    id: "3",
    category: "Faculty Feedback",
    subject: "Course feedback - Database Systems",
    date: "2025-01-08",
    status: "submitted",
  },
];

const Feedback: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"submit" | "history">("submit");
  const [selectedCategory, setSelectedCategory] =
    useState<FeedbackCategory | null>(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState("");
  const [subject, setSubject] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "submitted":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
            <ClockIcon className="w-3.5 h-3.5 mr-1" />
            Submitted
          </span>
        );
      case "reviewed":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
            <ClockIcon className="w-3.5 h-3.5 mr-1" />
            Under Review
          </span>
        );
      case "resolved":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircleIcon className="w-3.5 h-3.5 mr-1" />
            Resolved
          </span>
        );
      default:
        return null;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle feedback submission
    console.log({
      selectedCategory,
      rating,
      feedbackText,
      subject,
      isAnonymous,
    });
    // Reset form
    setSelectedCategory(null);
    setRating(0);
    setFeedbackText("");
    setSubject("");
    setIsAnonymous(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Feedback
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Share your feedback to help us improve
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {[
              {
                id: "submit",
                name: "Submit Feedback",
                icon: ChatBubbleLeftRightIcon,
              },
              { id: "history", name: "My Submissions", icon: ClockIcon },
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
          {activeTab === "submit" && (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Category Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Select Category
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        selectedCategory?.id === cat.id
                          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                      }`}
                    >
                      <div
                        className={`p-2 bg-${cat.color}-100 dark:bg-${cat.color}-900/30 rounded-lg w-fit mb-3`}
                      >
                        <cat.icon
                          className={`h-5 w-5 text-${cat.color}-600 dark:text-${cat.color}-400`}
                        />
                      </div>
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        {cat.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {cat.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {selectedCategory && (
                <>
                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Brief subject of your feedback"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Rating
                    </label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-1 focus:outline-none"
                        >
                          {star <= (hoverRating || rating) ? (
                            <StarSolidIcon className="h-8 w-8 text-yellow-400" />
                          ) : (
                            <StarIcon className="h-8 w-8 text-gray-300 dark:text-gray-600" />
                          )}
                        </button>
                      ))}
                      <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                        {rating > 0 && `${rating}/5`}
                      </span>
                    </div>
                  </div>

                  {/* Feedback Text */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Your Feedback
                    </label>
                    <textarea
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="Please provide detailed feedback..."
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      required
                    />
                  </div>

                  {/* Anonymous Option */}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="anonymous"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="h-4 w-4 text-blue-600 rounded border-gray-300 dark:border-gray-600 focus:ring-blue-500"
                    />
                    <label
                      htmlFor="anonymous"
                      className="text-sm text-gray-700 dark:text-gray-300"
                    >
                      Submit anonymously
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
                    >
                      <PaperAirplaneIcon className="h-5 w-5" />
                      Submit Feedback
                    </button>
                  </div>
                </>
              )}
            </form>
          )}

          {activeTab === "history" && (
            <div className="space-y-4">
              {submittedFeedbacks.length === 0 ? (
                <div className="text-center py-12">
                  <ChatBubbleLeftRightIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">
                    No feedback submitted yet
                  </p>
                </div>
              ) : (
                submittedFeedbacks.map((feedback) => (
                  <div
                    key={feedback.id}
                    className="p-4 rounded-xl border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
                            {feedback.category}
                          </span>
                          {getStatusBadge(feedback.status)}
                        </div>
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {feedback.subject}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          Submitted on{" "}
                          {new Date(feedback.date).toLocaleDateString()}
                        </p>
                        {feedback.response && (
                          <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <p className="text-sm text-green-800 dark:text-green-300">
                              <span className="font-medium">Response:</span>{" "}
                              {feedback.response}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Feedback;
