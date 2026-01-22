import React, { useState } from "react";
import {
  BeakerIcon,
  ClipboardDocumentCheckIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ClockIcon,
  PlayCircleIcon,
  DocumentTextIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";

interface Test {
  id: string;
  title: string;
  description: string;
  duration: number;
  questions: number;
  category: "personality" | "aptitude" | "interest" | "skills";
  status: "available" | "completed" | "locked";
  completedOn?: string;
}

interface Result {
  category: string;
  score: number;
  description: string;
}

const tests: Test[] = [
  {
    id: "1",
    title: "Personality Assessment",
    description:
      "Understand your personality traits, strengths, and work style preferences",
    duration: 30,
    questions: 60,
    category: "personality",
    status: "completed",
    completedOn: "2025-01-05",
  },
  {
    id: "2",
    title: "Career Interest Inventory",
    description:
      "Discover which career paths align with your interests and passions",
    duration: 25,
    questions: 50,
    category: "interest",
    status: "completed",
    completedOn: "2025-01-08",
  },
  {
    id: "3",
    title: "Cognitive Aptitude Test",
    description: "Measure your problem-solving abilities and cognitive skills",
    duration: 45,
    questions: 40,
    category: "aptitude",
    status: "available",
  },
  {
    id: "4",
    title: "Emotional Intelligence Assessment",
    description: "Evaluate your EQ and interpersonal skills",
    duration: 20,
    questions: 35,
    category: "personality",
    status: "available",
  },
  {
    id: "5",
    title: "Technical Skills Assessment",
    description: "Assess your technical competencies and skill levels",
    duration: 60,
    questions: 80,
    category: "skills",
    status: "locked",
  },
];

const personalityResults: Result[] = [
  {
    category: "Openness",
    score: 78,
    description: "High creativity and willingness to try new things",
  },
  {
    category: "Conscientiousness",
    score: 85,
    description: "Strong organization and goal-oriented behavior",
  },
  {
    category: "Extraversion",
    score: 62,
    description: "Balanced between social and solitary activities",
  },
  {
    category: "Agreeableness",
    score: 70,
    description: "Cooperative and considerate of others",
  },
  {
    category: "Emotional Stability",
    score: 75,
    description: "Generally calm under pressure",
  },
];

const interestAreas = [
  { name: "Technology", percentage: 92 },
  { name: "Research", percentage: 78 },
  { name: "Management", percentage: 65 },
  { name: "Creative Arts", percentage: 45 },
  { name: "Social Service", percentage: 55 },
];

const Psychometric: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "tests" | "results" | "recommendations"
  >("tests");
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);

  const completedTests = tests.filter((t) => t.status === "completed").length;

  const getCategoryColor = (category: string) => {
    const colors = {
      personality:
        "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
      aptitude:
        "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
      interest:
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      skills:
        "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
    };
    return colors[category as keyof typeof colors];
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircleIcon className="w-3.5 h-3.5 mr-1" />
            Completed
          </span>
        );
      case "available":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
            <PlayCircleIcon className="w-3.5 h-3.5 mr-1" />
            Available
          </span>
        );
      case "locked":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
            <ClockIcon className="w-3.5 h-3.5 mr-1" />
            Locked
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
            Psychometric Tests
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Discover your strengths, interests, and career compatibility
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
          <ClipboardDocumentCheckIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          <span className="text-sm font-medium text-purple-900 dark:text-purple-300">
            {completedTests}/{tests.length} Tests Completed
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <BeakerIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Tests Available
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {tests.length}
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
                {completedTests}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <ChartBarIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Profile Match
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                85%
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <AcademicCapIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Top Career
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                SDE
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
              { id: "tests", name: "Available Tests", icon: BeakerIcon },
              { id: "results", name: "My Results", icon: ChartBarIcon },
              {
                id: "recommendations",
                name: "Recommendations",
                icon: DocumentTextIcon,
              },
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
          {activeTab === "tests" && (
            <div className="space-y-4">
              {tests.map((test) => (
                <div
                  key={test.id}
                  className={`p-4 rounded-xl border transition-all ${
                    test.status === "locked"
                      ? "border-gray-200 dark:border-gray-700 opacity-60"
                      : "border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700"
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl ${
                          test.status === "completed"
                            ? "bg-green-100 dark:bg-green-900/30"
                            : test.status === "available"
                              ? "bg-purple-100 dark:bg-purple-900/30"
                              : "bg-gray-100 dark:bg-gray-700"
                        }`}
                      >
                        <BeakerIcon
                          className={`h-6 w-6 ${
                            test.status === "completed"
                              ? "text-green-600 dark:text-green-400"
                              : test.status === "available"
                                ? "text-purple-600 dark:text-purple-400"
                                : "text-gray-400"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {test.title}
                          </h3>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getCategoryColor(test.category)}`}
                          >
                            {test.category.charAt(0).toUpperCase() +
                              test.category.slice(1)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {test.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <ClockIcon className="h-4 w-4" />
                            {test.duration} mins
                          </span>
                          <span className="flex items-center gap-1">
                            <DocumentTextIcon className="h-4 w-4" />
                            {test.questions} Questions
                          </span>
                          {test.completedOn && (
                            <span>
                              Completed on{" "}
                              {new Date(test.completedOn).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {getStatusBadge(test.status)}
                      {test.status === "available" && (
                        <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium">
                          Start Test
                        </button>
                      )}
                      {test.status === "completed" && (
                        <button
                          onClick={() => setSelectedTest(test)}
                          className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium"
                        >
                          View Results
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "results" && (
            <div className="space-y-8">
              {/* Personality Traits */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Personality Profile (Big Five Model)
                </h3>
                <div className="space-y-4">
                  {personalityResults.map((result) => (
                    <div key={result.category} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {result.category}
                          </span>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {result.description}
                          </p>
                        </div>
                        <span className="font-bold text-gray-900 dark:text-white">
                          {result.score}%
                        </span>
                      </div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-500"
                          style={{ width: `${result.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interest Areas */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Career Interest Areas
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {interestAreas.map((area) => (
                    <div
                      key={area.name}
                      className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900 dark:text-white">
                          {area.name}
                        </span>
                        <span
                          className={`font-bold ${
                            area.percentage >= 80
                              ? "text-green-600 dark:text-green-400"
                              : area.percentage >= 60
                                ? "text-blue-600 dark:text-blue-400"
                                : "text-gray-600 dark:text-gray-400"
                          }`}
                        >
                          {area.percentage}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            area.percentage >= 80
                              ? "bg-green-500"
                              : area.percentage >= 60
                                ? "bg-blue-500"
                                : "bg-gray-400"
                          }`}
                          style={{ width: `${area.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "recommendations" && (
            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Based on Your Profile
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Your psychometric assessment indicates a strong fit for
                  technology-oriented roles with analytical and problem-solving
                  components.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { title: "Software Development", match: 92 },
                    { title: "Data Science", match: 88 },
                    { title: "Product Management", match: 75 },
                  ].map((career) => (
                    <div
                      key={career.title}
                      className="p-4 bg-white dark:bg-gray-800 rounded-lg"
                    >
                      <p className="font-medium text-gray-900 dark:text-white">
                        {career.title}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                          <div
                            className="h-full bg-green-500 rounded-full"
                            style={{ width: `${career.match}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-green-600 dark:text-green-400">
                          {career.match}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Development Areas
                </h3>
                <div className="space-y-3">
                  {[
                    "Consider taking public speaking courses to enhance communication skills",
                    "Join technical communities to expand networking and collaboration experience",
                    "Practice time management techniques for better productivity",
                    "Explore leadership opportunities in student organizations",
                  ].map((tip, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                    >
                      <CheckCircleIcon className="h-5 w-5 text-blue-500 mt-0.5" />
                      <p className="text-gray-700 dark:text-gray-300">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Psychometric;
