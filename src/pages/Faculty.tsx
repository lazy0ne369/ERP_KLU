import React, { useState, useEffect } from "react";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import { Card, Button, Input, Modal, Badge } from "../components/ui";
import { Faculty as FacultyType } from "../types";
import toast from "react-hot-toast";

// Mock data for demonstration
const mockFaculty: FacultyType[] = [
  {
    _id: "1",
    facultyId: "FAC001",
    name: "Dr. Ramesh Kumar",
    email: "ramesh.kumar@klu.edu",
    phone: "+91 9876543210",
    department: "CSE",
    designation: "Professor",
    specialization: "Machine Learning & AI",
    courses: ["CS301", "CS401", "CS501"],
    joiningDate: "2015-08-15",
    status: "active",
  },
  {
    _id: "2",
    facultyId: "FAC002",
    name: "Dr. Priya Sharma",
    email: "priya.sharma@klu.edu",
    phone: "+91 9876543211",
    department: "CSE",
    designation: "Associate Professor",
    specialization: "Data Structures & Algorithms",
    courses: ["CS201", "CS202"],
    joiningDate: "2018-06-20",
    status: "active",
  },
  {
    _id: "3",
    facultyId: "FAC003",
    name: "Prof. Suresh Reddy",
    email: "suresh.reddy@klu.edu",
    phone: "+91 9876543212",
    department: "ECE",
    designation: "Professor",
    specialization: "VLSI Design",
    courses: ["EC301", "EC302", "EC401"],
    joiningDate: "2012-03-10",
    status: "active",
  },
  {
    _id: "4",
    facultyId: "FAC004",
    name: "Dr. Lakshmi Devi",
    email: "lakshmi.devi@klu.edu",
    phone: "+91 9876543213",
    department: "EEE",
    designation: "Assistant Professor",
    specialization: "Power Systems",
    courses: ["EE201", "EE301"],
    joiningDate: "2020-01-15",
    status: "active",
  },
  {
    _id: "5",
    facultyId: "FAC005",
    name: "Dr. Venkat Rao",
    email: "venkat.rao@klu.edu",
    phone: "+91 9876543214",
    department: "MECH",
    designation: "Lecturer",
    specialization: "Thermodynamics",
    courses: ["ME101"],
    joiningDate: "2022-07-01",
    status: "on-leave",
  },
];

const Faculty: React.FC = () => {
  const [faculty, setFaculty] = useState<FacultyType[]>(mockFaculty);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState<FacultyType | null>(
    null,
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "CSE",
    designation: "Lecturer" as FacultyType["designation"],
    specialization: "",
  });

  const departments = ["CSE", "ECE", "EEE", "MECH", "CIVIL"];
  const designations: FacultyType["designation"][] = [
    "Professor",
    "Associate Professor",
    "Assistant Professor",
    "Lecturer",
  ];

  const filteredFaculty = faculty.filter(
    (f) =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.facultyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.specialization.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleOpenModal = (facultyMember?: FacultyType) => {
    if (facultyMember) {
      setEditingFaculty(facultyMember);
      setFormData({
        name: facultyMember.name,
        email: facultyMember.email,
        phone: facultyMember.phone,
        department: facultyMember.department,
        designation: facultyMember.designation,
        specialization: facultyMember.specialization,
      });
    } else {
      setEditingFaculty(null);
      setFormData({
        name: "",
        email: "",
        phone: "",
        department: "CSE",
        designation: "Lecturer",
        specialization: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingFaculty) {
        const updatedFaculty = faculty.map((f) =>
          f._id === editingFaculty._id ? { ...f, ...formData } : f,
        );
        setFaculty(updatedFaculty);
        toast.success("Faculty updated successfully");
      } else {
        const newFaculty: FacultyType = {
          _id: Date.now().toString(),
          facultyId: `FAC${String(faculty.length + 1).padStart(3, "0")}`,
          ...formData,
          courses: [],
          joiningDate: new Date().toISOString().split("T")[0],
          status: "active",
        };
        setFaculty([...faculty, newFaculty]);
        toast.success("Faculty added successfully");
      }
      setIsModalOpen(false);
    } catch (error) {
      toast.error("Operation failed. Please try again.");
    }
  };

  const handleDelete = async (facultyMember: FacultyType) => {
    if (
      window.confirm(`Are you sure you want to remove ${facultyMember.name}?`)
    ) {
      try {
        setFaculty(faculty.filter((f) => f._id !== facultyMember._id));
        toast.success("Faculty removed successfully");
      } catch (error) {
        toast.error("Failed to remove faculty");
      }
    }
  };

  const getStatusBadge = (status: FacultyType["status"]) => {
    const variants: Record<
      FacultyType["status"],
      "success" | "warning" | "default"
    > = {
      active: "success",
      "on-leave": "warning",
      retired: "default",
    };
    return <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>;
  };

  const getDesignationColor = (designation: FacultyType["designation"]) => {
    const colors: Record<FacultyType["designation"], string> = {
      Professor: "bg-purple-100 text-purple-800",
      "Associate Professor": "bg-blue-100 text-blue-800",
      "Assistant Professor": "bg-green-100 text-green-800",
      Lecturer: "bg-gray-100 text-gray-800",
    };
    return colors[designation];
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Faculty</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage faculty members and their courses
          </p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Faculty
        </Button>
      </div>

      {/* Filters and search */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search faculty by name, ID, department, or specialization..."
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
        </div>
      </Card>

      {/* Faculty grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFaculty.map((facultyMember) => (
          <Card
            key={facultyMember._id}
            className="hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <span className="text-xl font-bold text-white">
                    {facultyMember.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {facultyMember.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {facultyMember.facultyId}
                  </p>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleOpenModal(facultyMember)}
                  className="p-1.5 text-gray-400 hover:text-primary-600 rounded-lg hover:bg-gray-100"
                >
                  <PencilIcon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(facultyMember)}
                  className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-gray-100"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getDesignationColor(facultyMember.designation)}`}
                >
                  {facultyMember.designation}
                </span>
                {getStatusBadge(facultyMember.status)}
              </div>

              <div className="text-sm text-gray-600">
                <p className="font-medium text-gray-900">
                  {facultyMember.department}
                </p>
                <p className="text-gray-500">{facultyMember.specialization}</p>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <EnvelopeIcon className="h-4 w-4" />
                  <span className="truncate">{facultyMember.email}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-2">Assigned Courses</p>
                <div className="flex flex-wrap gap-1">
                  {facultyMember.courses.length > 0 ? (
                    facultyMember.courses.map((course) => (
                      <span
                        key={course}
                        className="px-2 py-0.5 bg-primary-50 text-primary-700 text-xs rounded-md"
                      >
                        {course}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-gray-400">
                      No courses assigned
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredFaculty.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-500">No faculty members found</p>
          </div>
        </Card>
      )}

      {/* Add/Edit Modal */}
      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingFaculty ? "Edit Faculty" : "Add New Faculty"}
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
                Designation
              </label>
              <select
                value={formData.designation}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    designation: e.target.value as FacultyType["designation"],
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                {designations.map((des) => (
                  <option key={des} value={des}>
                    {des}
                  </option>
                ))}
              </select>
            </div>
            <Input
              label="Specialization"
              value={formData.specialization}
              onChange={(e) =>
                setFormData({ ...formData, specialization: e.target.value })
              }
              placeholder="e.g., Machine Learning & AI"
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
              {editingFaculty ? "Update" : "Add"} Faculty
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Faculty;
