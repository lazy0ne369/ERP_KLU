import React, { useState } from "react";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  UsersIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { Card, Button, Input, Table, Modal, Badge } from "../components/ui";
import { Course } from "../types";
import toast from "react-hot-toast";

// Mock data
const mockCourses: Course[] = [
  {
    _id: "1",
    courseCode: "CS301",
    name: "Data Structures & Algorithms",
    description: "Fundamental data structures and algorithmic techniques",
    department: "CSE",
    credits: 4,
    semester: 3,
    facultyId: "1",
    facultyName: "Dr. Priya Sharma",
    maxStudents: 60,
    enrolledStudents: 58,
    schedule: [
      { day: "Monday", startTime: "09:00", endTime: "10:30", room: "R-201" },
      { day: "Wednesday", startTime: "09:00", endTime: "10:30", room: "R-201" },
    ],
  },
  {
    _id: "2",
    courseCode: "CS302",
    name: "Operating Systems",
    description: "Process management, memory management, file systems",
    department: "CSE",
    credits: 4,
    semester: 4,
    facultyId: "2",
    facultyName: "Prof. Ramesh Kumar",
    maxStudents: 60,
    enrolledStudents: 45,
    schedule: [
      { day: "Tuesday", startTime: "11:00", endTime: "12:30", room: "R-105" },
      { day: "Thursday", startTime: "11:00", endTime: "12:30", room: "R-105" },
    ],
  },
  {
    _id: "3",
    courseCode: "CS401",
    name: "Machine Learning",
    description: "Introduction to ML algorithms and applications",
    department: "CSE",
    credits: 3,
    semester: 5,
    facultyId: "1",
    facultyName: "Dr. Ramesh Kumar",
    maxStudents: 50,
    enrolledStudents: 50,
    schedule: [
      { day: "Monday", startTime: "14:00", endTime: "15:30", room: "Lab-3" },
      { day: "Friday", startTime: "14:00", endTime: "15:30", room: "Lab-3" },
    ],
  },
  {
    _id: "4",
    courseCode: "EC301",
    name: "Digital Signal Processing",
    description: "Signal analysis and processing techniques",
    department: "ECE",
    credits: 4,
    semester: 5,
    facultyId: "3",
    facultyName: "Prof. Suresh Reddy",
    maxStudents: 45,
    enrolledStudents: 38,
    schedule: [
      { day: "Wednesday", startTime: "11:00", endTime: "12:30", room: "R-301" },
      { day: "Friday", startTime: "11:00", endTime: "12:30", room: "R-301" },
    ],
  },
  {
    _id: "5",
    courseCode: "ME201",
    name: "Thermodynamics",
    description: "Laws of thermodynamics and applications",
    department: "MECH",
    credits: 3,
    semester: 3,
    facultyId: "5",
    facultyName: "Dr. Venkat Rao",
    maxStudents: 55,
    enrolledStudents: 42,
    schedule: [
      { day: "Tuesday", startTime: "09:00", endTime: "10:30", room: "R-401" },
    ],
  },
];

const Courses: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [formData, setFormData] = useState({
    courseCode: "",
    name: "",
    description: "",
    department: "CSE",
    credits: 3,
    semester: 1,
    maxStudents: 60,
  });

  const departments = ["CSE", "ECE", "EEE", "MECH", "CIVIL"];

  const filteredCourses = courses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.courseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.department.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleOpenModal = (course?: Course) => {
    if (course) {
      setEditingCourse(course);
      setFormData({
        courseCode: course.courseCode,
        name: course.name,
        description: course.description,
        department: course.department,
        credits: course.credits,
        semester: course.semester,
        maxStudents: course.maxStudents,
      });
    } else {
      setEditingCourse(null);
      setFormData({
        courseCode: "",
        name: "",
        description: "",
        department: "CSE",
        credits: 3,
        semester: 1,
        maxStudents: 60,
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingCourse) {
        const updatedCourses = courses.map((c) =>
          c._id === editingCourse._id ? { ...c, ...formData } : c,
        );
        setCourses(updatedCourses);
        toast.success("Course updated successfully");
      } else {
        const newCourse: Course = {
          _id: Date.now().toString(),
          ...formData,
          enrolledStudents: 0,
          schedule: [],
        };
        setCourses([...courses, newCourse]);
        toast.success("Course added successfully");
      }
      setIsModalOpen(false);
    } catch (error) {
      toast.error("Operation failed. Please try again.");
    }
  };

  const handleDelete = async (course: Course) => {
    if (window.confirm(`Are you sure you want to delete ${course.name}?`)) {
      try {
        setCourses(courses.filter((c) => c._id !== course._id));
        toast.success("Course deleted successfully");
      } catch (error) {
        toast.error("Failed to delete course");
      }
    }
  };

  const getEnrollmentStatus = (enrolled: number, max: number) => {
    const percentage = (enrolled / max) * 100;
    if (percentage >= 100) return { text: "Full", variant: "danger" as const };
    if (percentage >= 80)
      return { text: "Almost Full", variant: "warning" as const };
    return { text: "Available", variant: "success" as const };
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Courses</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage course catalog and schedules
          </p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Course
        </Button>
      </div>

      {/* Filters and search */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses by name, code, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
            <option value="">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
            <option value="">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Courses grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => {
          const enrollmentStatus = getEnrollmentStatus(
            course.enrolledStudents,
            course.maxStudents,
          );
          const enrollmentPercentage =
            (course.enrolledStudents / course.maxStudents) * 100;

          return (
            <Card
              key={course._id}
              className="hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 text-sm font-bold rounded-lg">
                      {course.courseCode}
                    </span>
                    <span className="text-xs text-gray-500">
                      {course.credits} Credits
                    </span>
                  </div>
                  <h3 className="mt-2 font-semibold text-gray-900">
                    {course.name}
                  </h3>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleOpenModal(course)}
                    className="p-1.5 text-gray-400 hover:text-primary-600 rounded-lg hover:bg-gray-100"
                  >
                    <PencilIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(course)}
                    className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-gray-100"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                {course.description}
              </p>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-4 text-sm">
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-md">
                    {course.department}
                  </span>
                  <span className="text-gray-500">
                    Semester {course.semester}
                  </span>
                </div>

                {course.facultyName && (
                  <div className="text-sm text-gray-600">
                    <span className="text-gray-500">Instructor: </span>
                    <span className="font-medium">{course.facultyName}</span>
                  </div>
                )}

                {/* Enrollment progress */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <div className="flex items-center gap-1 text-gray-500">
                      <UsersIcon className="h-4 w-4" />
                      <span>
                        {course.enrolledStudents}/{course.maxStudents} Students
                      </span>
                    </div>
                    <Badge variant={enrollmentStatus.variant}>
                      {enrollmentStatus.text}
                    </Badge>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        enrollmentPercentage >= 100
                          ? "bg-red-500"
                          : enrollmentPercentage >= 80
                            ? "bg-yellow-500"
                            : "bg-green-500"
                      }`}
                      style={{
                        width: `${Math.min(enrollmentPercentage, 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Schedule */}
                {course.schedule.length > 0 && (
                  <div className="pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                      <ClockIcon className="h-4 w-4" />
                      <span>Schedule</span>
                    </div>
                    <div className="space-y-1">
                      {course.schedule.map((slot, idx) => (
                        <div key={idx} className="text-sm text-gray-600">
                          {slot.day}: {slot.startTime} - {slot.endTime} (
                          {slot.room})
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-500">No courses found</p>
          </div>
        </Card>
      )}

      {/* Add/Edit Modal */}
      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCourse ? "Edit Course" : "Add New Course"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Course Code"
              value={formData.courseCode}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  courseCode: e.target.value.toUpperCase(),
                })
              }
              placeholder="e.g., CS301"
              required
            />
            <Input
              label="Course Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department
              </label>
              <select
                value={formData.department}
                onChange={(e) =>
                  setFormData({ ...formData, department: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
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
                value={formData.semester}
                onChange={(e) =>
                  setFormData({ ...formData, semester: Number(e.target.value) })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
            </div>
            <Input
              label="Credits"
              type="number"
              min="1"
              max="6"
              value={formData.credits}
              onChange={(e) =>
                setFormData({ ...formData, credits: Number(e.target.value) })
              }
              required
            />
            <Input
              label="Max Students"
              type="number"
              min="1"
              value={formData.maxStudents}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  maxStudents: Number(e.target.value),
                })
              }
              required
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="secondary"
              type="button"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editingCourse ? "Update" : "Add"} Course
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Courses;
