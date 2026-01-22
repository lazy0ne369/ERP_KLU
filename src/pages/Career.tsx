import React, { useState } from "react";
import {
  BriefcaseIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  StarIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

interface CareerPath {
  id: string;
  title: string;
  description: string;
  skills: string[];
  avgSalary: string;
  demand: "High" | "Medium" | "Low";
  companies: string[];
  courses: string[];
}

const careerPaths: CareerPath[] = [
  {
    id: "1",
    title: "Software Development Engineer",
    description:
      "Build and maintain software applications, from web apps to system software.",
    skills: [
      "Data Structures",
      "Algorithms",
      "System Design",
      "Problem Solving",
    ],
    avgSalary: "₹8-25 LPA",
    demand: "High",
    companies: ["Google", "Microsoft", "Amazon", "Meta"],
    courses: ["DSA", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    id: "2",
    title: "Data Scientist",
    description:
      "Analyze complex data to help organizations make better decisions.",
    skills: ["Machine Learning", "Statistics", "Python", "SQL"],
    avgSalary: "₹10-30 LPA",
    demand: "High",
    companies: ["Google", "Amazon", "Netflix", "Uber"],
    courses: ["Machine Learning", "Statistics", "Big Data", "Deep Learning"],
  },
  {
    id: "3",
    title: "Cloud Engineer",
    description:
      "Design, implement, and manage cloud infrastructure and services.",
    skills: ["AWS/Azure/GCP", "DevOps", "Linux", "Networking"],
    avgSalary: "₹8-22 LPA",
    demand: "High",
    companies: ["Amazon", "Microsoft", "Google", "IBM"],
    courses: ["Cloud Computing", "Computer Networks", "Operating Systems"],
  },
  {
    id: "4",
    title: "Product Manager",
    description:
      "Lead product development and strategy from conception to launch.",
    skills: ["Product Strategy", "Analytics", "Leadership", "Communication"],
    avgSalary: "₹15-40 LPA",
    demand: "Medium",
    companies: ["Google", "Meta", "Flipkart", "Swiggy"],
    courses: ["Business Analytics", "Project Management", "UX Design"],
  },
  {
    id: "5",
    title: "Cybersecurity Analyst",
    description:
      "Protect organizations from cyber threats and security breaches.",
    skills: ["Network Security", "Ethical Hacking", "Cryptography", "SIEM"],
    avgSalary: "₹7-20 LPA",
    demand: "High",
    companies: ["Cisco", "IBM", "Deloitte", "PwC"],
    courses: ["Computer Networks", "Cryptography", "Operating Systems"],
  },
];

const recommendations = [
  {
    id: "1",
    title: "Complete Python Certification",
    type: "Certification",
    relevance: 95,
    deadline: "Feb 2025",
  },
  {
    id: "2",
    title: "Apply for Summer Internship",
    type: "Opportunity",
    relevance: 90,
    deadline: "Jan 2025",
  },
  {
    id: "3",
    title: "Attend Tech Talk: AI in Industry",
    type: "Event",
    relevance: 85,
    deadline: "Jan 18, 2025",
  },
];

const Career: React.FC = () => {
  const [selectedPath, setSelectedPath] = useState<CareerPath | null>(null);
  const [activeTab, setActiveTab] = useState<
    "explore" | "assessment" | "roadmap"
  >("explore");

  const getDemandBadge = (demand: string) => {
    const colors = {
      High: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      Medium:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
      Low: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300",
    };
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[demand as keyof typeof colors]}`}
      >
        {demand} Demand
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Career Choice
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Explore career paths and plan your future
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2">
          <AcademicCapIcon className="h-5 w-5" />
          Take Career Assessment
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {[
              { id: "explore", name: "Explore Careers", icon: BriefcaseIcon },
              { id: "assessment", name: "My Assessment", icon: ChartBarIcon },
              { id: "roadmap", name: "Career Roadmap", icon: ArrowRightIcon },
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
          {activeTab === "explore" && (
            <div className="space-y-6">
              {/* Career Paths Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {careerPaths.map((path) => (
                  <div
                    key={path.id}
                    onClick={() => setSelectedPath(path)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedPath?.id === path.id
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <BriefcaseIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {path.title}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {path.description}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getDemandBadge(path.demand)}
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {path.avgSalary}
                        </span>
                      </div>
                      <ArrowRightIcon className="h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Path Details */}
              {selectedPath && (
                <div className="mt-6 p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    {selectedPath.title} - Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                        Required Skills
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedPath.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 rounded text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                        Top Companies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedPath.companies.map((company) => (
                          <span
                            key={company}
                            className="px-2 py-1 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded text-sm flex items-center gap-1"
                          >
                            <BuildingOfficeIcon className="h-3.5 w-3.5" />
                            {company}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                        Relevant Courses
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedPath.courses.map((course) => (
                          <span
                            key={course}
                            className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded text-sm"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "assessment" && (
            <div className="space-y-6">
              <div className="text-center py-8">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">78%</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Career Readiness Score
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                  Based on your skills, grades, and activities
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <StarIcon className="h-5 w-5 text-yellow-500" />
                    <span className="font-medium text-gray-900 dark:text-white">
                      Technical Skills
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-600 rounded-full">
                      <div className="h-full w-[85%] bg-green-500 rounded-full" />
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      85%
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <StarIcon className="h-5 w-5 text-yellow-500" />
                    <span className="font-medium text-gray-900 dark:text-white">
                      Soft Skills
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-600 rounded-full">
                      <div className="h-full w-[70%] bg-blue-500 rounded-full" />
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      70%
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <StarIcon className="h-5 w-5 text-yellow-500" />
                    <span className="font-medium text-gray-900 dark:text-white">
                      Experience
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-600 rounded-full">
                      <div className="h-full w-[60%] bg-purple-500 rounded-full" />
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      60%
                    </span>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Personalized Recommendations
                </h3>
                <div className="space-y-3">
                  {recommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <CheckCircleIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {rec.title}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {rec.type} • {rec.relevance}% Match
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <ClockIcon className="h-4 w-4" />
                        {rec.deadline}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "roadmap" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Your Career Roadmap
                </h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Target: Software Development Engineer
                </span>
              </div>

              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />

                {[
                  {
                    year: "Year 1-2",
                    status: "completed",
                    items: [
                      "Complete Core CS Courses",
                      "Learn Programming Fundamentals",
                      "Build First Projects",
                    ],
                  },
                  {
                    year: "Year 2-3",
                    status: "current",
                    items: [
                      "Master Data Structures & Algorithms",
                      "Complete 2+ Internships",
                      "Contribute to Open Source",
                    ],
                  },
                  {
                    year: "Year 3-4",
                    status: "upcoming",
                    items: [
                      "Specialize in Domain",
                      "Build Portfolio Projects",
                      "Prepare for Placements",
                    ],
                  },
                  {
                    year: "Post Graduation",
                    status: "upcoming",
                    items: [
                      "Join Dream Company",
                      "Continue Learning",
                      "Build Professional Network",
                    ],
                  },
                ].map((phase, idx) => (
                  <div key={idx} className="relative pl-16 pb-8">
                    <div
                      className={`absolute left-6 w-4 h-4 rounded-full border-2 ${
                        phase.status === "completed"
                          ? "bg-green-500 border-green-500"
                          : phase.status === "current"
                            ? "bg-blue-500 border-blue-500"
                            : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                      }`}
                    />
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {phase.year}
                        </h4>
                        {phase.status === "completed" && (
                          <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-xs rounded-full">
                            Completed
                          </span>
                        )}
                        {phase.status === "current" && (
                          <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 text-xs rounded-full">
                            In Progress
                          </span>
                        )}
                      </div>
                      <ul className="space-y-2">
                        {phase.items.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"
                          >
                            <CheckCircleIcon
                              className={`h-4 w-4 ${
                                phase.status === "completed"
                                  ? "text-green-500"
                                  : "text-gray-400"
                              }`}
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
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

export default Career;
