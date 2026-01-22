import React, { useState } from "react";
import {
  UserCircleIcon,
  EnvelopeIcon,
  PhoneIcon,
  AcademicCapIcon,
  MapPinIcon,
  CalendarDaysIcon,
  PencilSquareIcon,
  CameraIcon,
  IdentificationIcon,
  BuildingOfficeIcon,
} from "@heroicons/react/24/outline";
import { useAuth } from "../contexts/AuthContext";

interface ProfileData {
  personal: {
    name: string;
    rollNumber: string;
    email: string;
    phone: string;
    dob: string;
    gender: string;
    bloodGroup: string;
    address: string;
    photo: string;
  };
  academic: {
    program: string;
    branch: string;
    section: string;
    semester: number;
    batch: string;
    advisor: string;
    cgpa: number;
  };
  parent: {
    fatherName: string;
    fatherPhone: string;
    motherName: string;
    motherPhone: string;
    guardianEmail: string;
  };
}

// Demo data - Synced with KLERP
const profileData: ProfileData = {
  personal: {
    name: "Sohan Kumar Sahu",
    rollNumber: "2400031488",
    email: "2400031488@kluniversity.in",
    phone: "+91 98765 43210",
    dob: "March 15, 2006",
    gender: "Male",
    bloodGroup: "B+",
    address: "Vijayawada, Andhra Pradesh - 520001",
    photo: "",
  },
  academic: {
    program: "B.Tech",
    branch: "Computer Science and Engineering",
    section: "S-2-B",
    semester: 2,
    batch: "2024-2028",
    advisor: "Dr. Ramesh Kumar",
    cgpa: 9.38,
  },
  parent: {
    fatherName: "Rajesh Sahu",
    fatherPhone: "+91 98765 12345",
    motherName: "Sunita Sahu",
    motherPhone: "+91 98765 54321",
    guardianEmail: "rajesh.sahu@gmail.com",
  },
};

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<
    "personal" | "academic" | "parent"
  >("personal");

  const tabs = [
    { id: "personal", label: "Personal Info", icon: UserCircleIcon },
    { id: "academic", label: "Academic Info", icon: AcademicCapIcon },
    { id: "parent", label: "Parent/Guardian", icon: IdentificationIcon },
  ];

  return (
    <div className="space-y-6">
      {/* Header Card with Photo */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Profile Photo */}
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-white/20 backdrop-blur flex items-center justify-center overflow-hidden border-4 border-white/30">
              {profileData.personal.photo ? (
                <img
                  src={profileData.personal.photo}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserCircleIcon className="w-20 h-20 text-white/70" />
              )}
            </div>
            <button
              title="Change profile photo"
              className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg text-blue-600 hover:bg-blue-50 transition-colors"
            >
              <CameraIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Basic Info */}
          <div className="text-center md:text-left flex-1">
            <h1 className="text-2xl font-bold">
              {user?.name || profileData.personal.name}
            </h1>
            <p className="text-blue-100 mt-1">
              {profileData.personal.rollNumber}
            </p>
            <p className="text-blue-100">{profileData.academic.branch}</p>
            <div className="flex flex-wrap gap-3 mt-3 justify-center md:justify-start">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                {profileData.academic.program} • Semester{" "}
                {profileData.academic.semester}
              </span>
              <span className="px-3 py-1 bg-green-500/30 rounded-full text-sm">
                CGPA: {profileData.academic.cgpa}
              </span>
            </div>
          </div>

          {/* Edit Button */}
          <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg flex items-center gap-2 transition-colors">
            <PencilSquareIcon className="w-5 h-5" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Personal Info Tab */}
          {activeTab === "personal" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoCard
                icon={UserCircleIcon}
                label="Full Name"
                value={profileData.personal.name}
              />
              <InfoCard
                icon={IdentificationIcon}
                label="Roll Number"
                value={profileData.personal.rollNumber}
              />
              <InfoCard
                icon={EnvelopeIcon}
                label="Email"
                value={profileData.personal.email}
              />
              <InfoCard
                icon={PhoneIcon}
                label="Phone"
                value={profileData.personal.phone}
              />
              <InfoCard
                icon={CalendarDaysIcon}
                label="Date of Birth"
                value={profileData.personal.dob}
              />
              <InfoCard
                icon={UserCircleIcon}
                label="Gender"
                value={profileData.personal.gender}
              />
              <InfoCard
                icon={UserCircleIcon}
                label="Blood Group"
                value={profileData.personal.bloodGroup}
                highlight
              />
              <InfoCard
                icon={MapPinIcon}
                label="Address"
                value={profileData.personal.address}
                fullWidth
              />
            </div>
          )}

          {/* Academic Info Tab */}
          {activeTab === "academic" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoCard
                icon={AcademicCapIcon}
                label="Program"
                value={profileData.academic.program}
              />
              <InfoCard
                icon={BuildingOfficeIcon}
                label="Branch"
                value={profileData.academic.branch}
              />
              <InfoCard
                icon={UserCircleIcon}
                label="Section"
                value={profileData.academic.section}
              />
              <InfoCard
                icon={CalendarDaysIcon}
                label="Current Semester"
                value={`Semester ${profileData.academic.semester}`}
              />
              <InfoCard
                icon={CalendarDaysIcon}
                label="Batch"
                value={profileData.academic.batch}
              />
              <InfoCard
                icon={UserCircleIcon}
                label="Faculty Advisor"
                value={profileData.academic.advisor}
              />
              <div className="md:col-span-2">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-green-600 font-medium">
                        Current CGPA
                      </p>
                      <p className="text-4xl font-bold text-green-700 mt-1">
                        {profileData.academic.cgpa}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-green-600">Performance</p>
                      <p className="text-lg font-semibold text-green-700">
                        Excellent
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Parent/Guardian Tab */}
          {activeTab === "parent" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoCard
                icon={UserCircleIcon}
                label="Father's Name"
                value={profileData.parent.fatherName}
              />
              <InfoCard
                icon={PhoneIcon}
                label="Father's Phone"
                value={profileData.parent.fatherPhone}
              />
              <InfoCard
                icon={UserCircleIcon}
                label="Mother's Name"
                value={profileData.parent.motherName}
              />
              <InfoCard
                icon={PhoneIcon}
                label="Mother's Phone"
                value={profileData.parent.motherPhone}
              />
              <InfoCard
                icon={EnvelopeIcon}
                label="Guardian Email"
                value={profileData.parent.guardianEmail}
                fullWidth
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Info Card Component
const InfoCard: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  highlight?: boolean;
  fullWidth?: boolean;
}> = ({ icon: Icon, label, value, highlight, fullWidth }) => (
  <div className={`${fullWidth ? "md:col-span-2" : ""}`}>
    <div
      className={`flex items-start gap-4 p-4 rounded-xl ${highlight ? "bg-red-50 border border-red-200" : "bg-gray-50"}`}
    >
      <div
        className={`p-2 rounded-lg ${highlight ? "bg-red-100" : "bg-white"}`}
      >
        <Icon
          className={`w-5 h-5 ${highlight ? "text-red-600" : "text-gray-600"}`}
        />
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p
          className={`font-medium ${highlight ? "text-red-700" : "text-gray-900"}`}
        >
          {value}
        </p>
      </div>
    </div>
  </div>
);

export default Profile;
