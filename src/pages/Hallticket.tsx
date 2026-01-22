import React from "react";
import {
  TicketIcon,
  DocumentArrowDownIcon,
  CalendarDaysIcon,
  UserIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  QrCodeIcon,
  PrinterIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

interface HallticketData {
  examType: string;
  semester: string;
  year: string;
  student: {
    name: string;
    rollNumber: string;
    branch: string;
    section: string;
    photo: string;
  };
  venue: {
    building: string;
    room: string;
    seatNumber: string;
  };
  subjects: {
    code: string;
    name: string;
    date: string;
    time: string;
  }[];
  issued: string;
  validUntil: string;
  barcode: string;
}

// Demo data - Synced with KLERP
const hallticketData: HallticketData = {
  examType: "Mid Semester Examination",
  semester: "II",
  year: "2025-26",
  student: {
    name: "Sohan Kumar Sahu",
    rollNumber: "2400031488",
    branch: "Computer Science and Engineering",
    section: "S-2-B",
    photo: "",
  },
  venue: {
    building: "Academic Block - A",
    room: "Room C017",
    seatNumber: "S-1",
  },
  subjects: [
    {
      code: "24CS08EF",
      name: "Perception and Computer Vision in Autonomous Systems",
      date: "Feb 10, 2026",
      time: "10:00 AM",
    },
    {
      code: "24MT2019",
      name: "Probability and Statistics",
      date: "Feb 12, 2026",
      time: "10:00 AM",
    },
    {
      code: "24CS2203",
      name: "Design and Analysis of Algorithms",
      date: "Feb 14, 2026",
      time: "02:00 PM",
    },
    {
      code: "24CS2258F",
      name: "Natural Language Processing",
      date: "Feb 16, 2026",
      time: "10:00 AM",
    },
    {
      code: "24CS2204E",
      name: "Cloud Infrastructure and Services",
      date: "Feb 18, 2026",
      time: "02:00 PM",
    },
  ],
  issued: "January 22, 2026",
  validUntil: "February 28, 2026",
  barcode: "KLERP-2400031488-MID-ES26",
};

const Hallticket: React.FC = () => {
  const handleDownload = () => {
    // In a real app, this would generate and download a PDF
    alert("Hall ticket will be downloaded as PDF");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hall Ticket</h1>
          <p className="text-gray-500 mt-1">
            Download and print your examination hall ticket
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <DocumentArrowDownIcon className="w-5 h-5" />
            Download PDF
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <PrinterIcon className="w-5 h-5" />
            Print
          </button>
        </div>
      </div>

      {/* Hall Ticket Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden print:shadow-none">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                <AcademicCapIcon className="w-10 h-10 text-blue-700" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">KL University</h2>
                <p className="text-blue-100">Deemed to be University</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-100">Academic Year</p>
              <p className="text-xl font-bold">{hallticketData.year}</p>
            </div>
          </div>
        </div>

        {/* Exam Title */}
        <div className="bg-blue-50 border-b border-blue-100 px-6 py-4">
          <div className="flex items-center justify-center gap-2">
            <TicketIcon className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-bold text-blue-800 text-center">
              {hallticketData.examType} - Semester {hallticketData.semester}
            </h3>
          </div>
        </div>

        {/* Student Info */}
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Photo & QR */}
            <div className="flex flex-col items-center gap-4">
              <div className="w-32 h-40 bg-gray-100 rounded-xl border-2 border-gray-200 flex items-center justify-center overflow-hidden">
                {hallticketData.student.photo ? (
                  <img
                    src={hallticketData.student.photo}
                    alt="Student"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserIcon className="w-16 h-16 text-gray-400" />
                )}
              </div>
              <div className="w-32 h-32 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-center">
                <QrCodeIcon className="w-20 h-20 text-gray-400" />
              </div>
            </div>

            {/* Details */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoRow
                icon={UserIcon}
                label="Student Name"
                value={hallticketData.student.name}
              />
              <InfoRow
                icon={AcademicCapIcon}
                label="Roll Number"
                value={hallticketData.student.rollNumber}
                highlight
              />
              <InfoRow
                icon={BuildingOfficeIcon}
                label="Branch"
                value={hallticketData.student.branch}
              />
              <InfoRow
                icon={UserIcon}
                label="Section"
                value={hallticketData.student.section}
              />
              <InfoRow
                icon={BuildingOfficeIcon}
                label="Exam Venue"
                value={hallticketData.venue.building}
              />
              <InfoRow
                icon={BuildingOfficeIcon}
                label="Room"
                value={hallticketData.venue.room}
              />
              <InfoRow
                icon={TicketIcon}
                label="Seat Number"
                value={hallticketData.venue.seatNumber}
                highlight
              />
              <InfoRow
                icon={CalendarDaysIcon}
                label="Valid Until"
                value={hallticketData.validUntil}
              />
            </div>
          </div>
        </div>

        {/* Exam Schedule */}
        <div className="px-6 pb-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">
            Examination Schedule
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Code
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Subject
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Date
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {hallticketData.subjects.map((subject, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {subject.code}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {subject.name}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 text-center">
                      {subject.date}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 text-center">
                      {subject.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-amber-50 border-t border-amber-200 px-6 py-4">
          <h4 className="font-semibold text-amber-800 mb-2">
            Important Instructions
          </h4>
          <ul className="text-sm text-amber-700 space-y-1">
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
              Carry this hall ticket along with your college ID card
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
              Report to the examination hall 30 minutes before the scheduled
              time
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
              Electronic devices including mobile phones are strictly prohibited
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
              Follow the prescribed dress code - formal attire only
            </li>
          </ul>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            <p>Issued on: {hallticketData.issued}</p>
            <p className="font-mono text-xs mt-1">{hallticketData.barcode}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Controller of Examinations</p>
            <p className="text-xs text-gray-400 mt-1">
              This is a computer-generated document
            </p>
          </div>
        </div>
      </div>

      {/* Previous Hall Tickets */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Previous Hall Tickets
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <HallticketCard
            type="End Semester"
            semester="III"
            year="2025"
            status="expired"
          />
          <HallticketCard
            type="Mid Semester"
            semester="III"
            year="2025"
            status="expired"
          />
          <HallticketCard
            type="End Semester"
            semester="II"
            year="2024"
            status="expired"
          />
        </div>
      </div>
    </div>
  );
};

// Info Row Component
const InfoRow: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  highlight?: boolean;
}> = ({ icon: Icon, label, value, highlight }) => (
  <div
    className={`flex items-center gap-3 p-3 rounded-lg ${highlight ? "bg-blue-50" : "bg-gray-50"}`}
  >
    <Icon
      className={`w-5 h-5 ${highlight ? "text-blue-600" : "text-gray-500"}`}
    />
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p
        className={`font-medium ${highlight ? "text-blue-700" : "text-gray-900"}`}
      >
        {value}
      </p>
    </div>
  </div>
);

// Hall Ticket Card Component
const HallticketCard: React.FC<{
  type: string;
  semester: string;
  year: string;
  status: "active" | "expired";
}> = ({ type, semester, year, status }) => (
  <div className="border border-gray-200 rounded-xl p-4 hover:border-blue-200 transition-colors cursor-pointer">
    <div className="flex items-center justify-between mb-3">
      <TicketIcon className="w-8 h-8 text-gray-400" />
      <span
        className={`text-xs px-2 py-1 rounded-full ${
          status === "active"
            ? "bg-green-100 text-green-700"
            : "bg-gray-100 text-gray-500"
        }`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    </div>
    <h4 className="font-medium text-gray-900">{type}</h4>
    <p className="text-sm text-gray-500">
      Semester {semester} • {year}
    </p>
    <button className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
      <DocumentArrowDownIcon className="w-4 h-4" />
      Download
    </button>
  </div>
);

export default Hallticket;
