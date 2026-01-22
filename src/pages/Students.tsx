import React, { useState, useEffect } from "react";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { Card, Button, Input, Table, Modal, Badge } from "../components/ui";
import { Student } from "../types";
import apiService from "../services/api";
import toast from "react-hot-toast";

// Mock data for demonstration
const mockStudents: Student[] = [
  {
    _id: "1",
    studentId: "KL2024001",
    name: "Rahul Sharma",
    email: "rahul.sharma@klu.edu",
    phone: "+91 9876543210",
    department: "CSE",
    semester: 4,
    section: "A",
    enrollmentDate: "2022-08-15",
    status: "active",
    cgpa: 9.5,
  },
  {
    _id: "2",
    studentId: "KL2024002",
    name: "Priya Patel",
    email: "priya.patel@klu.edu",
    phone: "+91 9876543211",
    department: "ECE",
    semester: 6,
    section: "B",
    enrollmentDate: "2021-08-15",
    status: "active",
    cgpa: 9.2,
  },
  {
    _id: "3",
    studentId: "KL2024003",
    name: "Arjun Reddy",
    email: "arjun.reddy@klu.edu",
    phone: "+91 9876543212",
    department: "CSE",
    semester: 2,
    section: "A",
    enrollmentDate: "2023-08-15",
    status: "active",
    cgpa: 7.8,
  },
  {
    _id: "4",
    studentId: "KL2024004",
    name: "Sneha Kumar",
    email: "sneha.kumar@klu.edu",
    phone: "+91 9876543213",
    department: "MECH",
    semester: 8,
    section: "C",
    enrollmentDate: "2020-08-15",
    status: "graduated",
    cgpa: 8.9,
  },
  {
    _id: "5",
    studentId: "KL2024005",
    name: "Vikram Singh",
    email: "vikram.singh@klu.edu",
    phone: "+91 9876543214",
    department: "EEE",
    semester: 4,
    section: "A",
    enrollmentDate: "2022-08-15",
    status: "inactive",
    cgpa: 6.5,
  },
];

const Students: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "CSE",
    semester: 1,
    section: "A",
  });

  const departments = ["CSE", "ECE", "EEE", "MECH", "CIVIL"];
  const sections = ["A", "B", "C", "D"];

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      // Try to fetch from API, fall back to mock data
      const response = await apiService.getStudents();
      if (response && response.length > 0) {
        setStudents(response);
      }
    } catch (error) {
      // Using mock data
      console.log("Using mock data");
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.department.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleOpenModal = (student?: Student) => {
    if (student) {
      setEditingStudent(student);
      setFormData({
        name: student.name,
        email: student.email,
        phone: student.phone,
        department: student.department,
        semester: student.semester,
        section: student.section,
      });
    } else {
      setEditingStudent(null);
      setFormData({
        name: "",
        email: "",
        phone: "",
        department: "CSE",
        semester: 1,
        section: "A",
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingStudent) {
        // Update existing student
        const updatedStudents = students.map((s) =>
          s._id === editingStudent._id ? { ...s, ...formData } : s,
        );
        setStudents(updatedStudents);
        toast.success("Student updated successfully");
      } else {
        // Add new student
        const newStudent: Student = {
          _id: Date.now().toString(),
          studentId: `KL${new Date().getFullYear()}${String(students.length + 1).padStart(3, "0")}`,
          ...formData,
          enrollmentDate: new Date().toISOString().split("T")[0],
          status: "active",
          cgpa: 0,
        };
        setStudents([...students, newStudent]);
        toast.success("Student added successfully");
      }
      setIsModalOpen(false);
    } catch (error) {
      toast.error("Operation failed. Please try again.");
    }
  };

  const handleDelete = async (student: Student) => {
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      try {
        setStudents(students.filter((s) => s._id !== student._id));
        toast.success("Student deleted successfully");
      } catch (error) {
        toast.error("Failed to delete student");
      }
    }
  };

  const getStatusBadge = (status: Student["status"]) => {
    const variants: Record<Student["status"], "success" | "warning" | "info"> =
      {
        active: "success",
        inactive: "warning",
        graduated: "info",
      };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  const columns = [
    {
      key: "studentId",
      header: "Student ID",
      render: (student: Student) => (
        <span className="font-medium text-primary-600">
          {student.studentId}
        </span>
      ),
    },
    {
      key: "name",
      header: "Name",
      render: (student: Student) => (
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
            <span className="text-sm font-medium text-primary-600">
              {student.name.charAt(0)}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{student.name}</p>
            <p className="text-sm text-gray-500">{student.email}</p>
          </div>
        </div>
      ),
    },
    { key: "department", header: "Department" },
    {
      key: "semester",
      header: "Semester",
      render: (student: Student) =>
        `Sem ${student.semester} - ${student.section}`,
    },
    {
      key: "cgpa",
      header: "CGPA",
      render: (student: Student) => (
        <span
          className={
            student.cgpa && student.cgpa >= 8
              ? "text-green-600 font-medium"
              : ""
          }
        >
          {student.cgpa?.toFixed(2) || "N/A"}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (student: Student) => getStatusBadge(student.status),
    },
    {
      key: "actions",
      header: "Actions",
      render: (student: Student) => (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleOpenModal(student);
            }}
            className="p-1 text-gray-400 hover:text-primary-600"
          >
            <PencilIcon className="h-5 w-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(student);
            }}
            className="p-1 text-gray-400 hover:text-red-600"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Students</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage student records and enrollment
          </p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Student
        </Button>
      </div>

      {/* Filters and search */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search students by name, ID, email, or department..."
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
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="graduated">Graduated</option>
          </select>
        </div>
      </Card>

      {/* Students table */}
      <Card padding="none">
        <Table
          columns={columns}
          data={filteredStudents}
          loading={loading}
          emptyMessage="No students found"
        />
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingStudent ? "Edit Student" : "Add New Student"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
            <Input
              label="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              required
            />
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
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Section
              </label>
              <select
                value={formData.section}
                onChange={(e) =>
                  setFormData({ ...formData, section: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                {sections.map((sec) => (
                  <option key={sec} value={sec}>
                    Section {sec}
                  </option>
                ))}
              </select>
            </div>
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
              {editingStudent ? "Update" : "Add"} Student
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Students;
