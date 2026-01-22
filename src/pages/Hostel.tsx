import React, { useState } from "react";
import {
  BuildingOffice2Icon,
  UserGroupIcon,
  WrenchScrewdriverIcon,
  ClipboardDocumentCheckIcon,
  ExclamationCircleIcon,
  CheckCircleIcon,
  ClockIcon,
  CalendarDaysIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

interface RoomDetails {
  blockName: string;
  roomNumber: string;
  floor: number;
  type: "single" | "double" | "triple";
  amenities: string[];
  roommates: {
    name: string;
    rollNumber: string;
    branch: string;
    phone: string;
  }[];
}

interface Complaint {
  id: number;
  title: string;
  description: string;
  category: "maintenance" | "electrical" | "plumbing" | "cleaning" | "other";
  status: "pending" | "in-progress" | "resolved";
  createdAt: string;
  resolvedAt?: string;
}

interface MessMenu {
  day: string;
  breakfast: string;
  lunch: string;
  snacks: string;
  dinner: string;
}

// Demo data - Synced with KLERP (Sohan Kumar Sahu - 2400031488)
const roomDetails: RoomDetails = {
  blockName: "Block B - Ganga Bhavan",
  roomNumber: "B-208",
  floor: 2,
  type: "double",
  amenities: [
    "AC",
    "Attached Bathroom",
    "Wi-Fi",
    "Study Table",
    "Wardrobe",
    "Hot Water",
  ],
  roommates: [
    {
      name: "Vikram Reddy",
      rollNumber: "2400031502",
      branch: "CSE",
      phone: "+91 98765 11111",
    },
  ],
};

const complaints: Complaint[] = [
  {
    id: 1,
    title: "AC not cooling properly",
    description:
      "The AC in room A-305 is not cooling effectively. Needs servicing.",
    category: "maintenance",
    status: "in-progress",
    createdAt: "Jan 20, 2026",
  },
  {
    id: 2,
    title: "Water leakage in bathroom",
    description: "There is water leakage from the tap in the bathroom.",
    category: "plumbing",
    status: "resolved",
    createdAt: "Jan 10, 2026",
    resolvedAt: "Jan 12, 2026",
  },
  {
    id: 3,
    title: "Light not working",
    description: "The tube light near the study table is not working.",
    category: "electrical",
    status: "pending",
    createdAt: "Jan 22, 2026",
  },
];

const messMenu: MessMenu[] = [
  {
    day: "Monday",
    breakfast: "Idli, Sambar, Chutney, Boiled Eggs",
    lunch: "Rice, Dal, Aloo Gobi, Raita, Roti",
    snacks: "Samosa, Tea",
    dinner: "Chapati, Paneer Butter Masala, Rice, Dal",
  },
  {
    day: "Tuesday",
    breakfast: "Poha, Sprouts, Banana, Tea",
    lunch: "Rice, Sambar, Cabbage Fry, Curd, Papad",
    snacks: "Bread Pakora, Tea",
    dinner: "Rice, Chicken Curry, Dal, Chapati",
  },
  {
    day: "Wednesday",
    breakfast: "Dosa, Sambar, Chutney, Juice",
    lunch: "Biryani, Raita, Boiled Egg, Mirchi Ka Salan",
    snacks: "Biscuits, Milk",
    dinner: "Chapati, Mix Veg, Rice, Dal Tadka",
  },
  {
    day: "Thursday",
    breakfast: "Upma, Vada, Chutney, Tea",
    lunch: "Rice, Rasam, Beans Curry, Papad, Pickle",
    snacks: "Puff, Tea",
    dinner: "Roti, Egg Curry, Rice, Dal",
  },
  {
    day: "Friday",
    breakfast: "Paratha, Curd, Pickle, Tea",
    lunch: "Rice, Dal Fry, Bhindi Masala, Roti, Salad",
    snacks: "Pakora, Tea",
    dinner: "Fish Curry, Rice, Chapati, Dal",
  },
  {
    day: "Saturday",
    breakfast: "Puri, Aloo Bhaji, Sprouts",
    lunch: "Rice, Sambar, Potato Fry, Curd, Papad",
    snacks: "Mixture, Juice",
    dinner: "Chapati, Chole, Rice, Kheer",
  },
  {
    day: "Sunday",
    breakfast: "Chole Bhature, Lassi, Fruits",
    lunch: "Special Biryani, Chicken, Raita, Sweet",
    snacks: "Ice Cream, Snacks",
    dinner: "Chapati, Paneer Dish, Rice, Dal, Gulab Jamun",
  },
];

const Hostel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"room" | "complaints" | "mess">(
    "room",
  );
  const [showComplaintForm, setShowComplaintForm] = useState(false);

  const getStatusColor = (status: Complaint["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "in-progress":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "resolved":
        return "bg-green-100 text-green-700 border-green-200";
    }
  };

  const getCategoryIcon = (category: Complaint["category"]) => {
    switch (category) {
      case "maintenance":
        return WrenchScrewdriverIcon;
      case "electrical":
        return ExclamationCircleIcon;
      case "plumbing":
        return WrenchScrewdriverIcon;
      case "cleaning":
        return ClipboardDocumentCheckIcon;
      default:
        return ExclamationCircleIcon;
    }
  };

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const todayMenu = messMenu.find((m) => m.day === today) || messMenu[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Hostel</h1>
        <p className="text-gray-500 mt-1">
          Room details, complaints, and mess menu
        </p>
      </div>

      {/* Quick Info */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <BuildingOffice2Icon className="w-8 h-8 opacity-80" />
            <span className="text-2xl font-bold">{roomDetails.roomNumber}</span>
          </div>
          <p className="mt-2 text-blue-100 text-sm">Room Number</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <MapPinIcon className="w-8 h-8 text-purple-500" />
            <span className="text-xl font-bold text-gray-900">
              Floor {roomDetails.floor}
            </span>
          </div>
          <p className="mt-2 text-gray-500 text-sm">{roomDetails.blockName}</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <UserGroupIcon className="w-8 h-8 text-green-500" />
            <span className="text-2xl font-bold text-gray-900">
              {roomDetails.roommates.length + 1}
            </span>
          </div>
          <p className="mt-2 text-gray-500 text-sm">Room Occupants</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <ClipboardDocumentCheckIcon className="w-8 h-8 text-orange-500" />
            <span className="text-2xl font-bold text-gray-900">
              {complaints.filter((c) => c.status !== "resolved").length}
            </span>
          </div>
          <p className="mt-2 text-gray-500 text-sm">Active Complaints</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border border-gray-200 w-fit">
        <button
          onClick={() => setActiveTab("room")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "room"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Room Details
        </button>
        <button
          onClick={() => setActiveTab("complaints")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "complaints"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Complaints
        </button>
        <button
          onClick={() => setActiveTab("mess")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "mess"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Mess Menu
        </button>
      </div>

      {activeTab === "room" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">
                Room Information
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <InfoItem label="Block" value={roomDetails.blockName} />
              <InfoItem label="Room Number" value={roomDetails.roomNumber} />
              <InfoItem
                label="Floor"
                value={`${roomDetails.floor}${getOrdinalSuffix(roomDetails.floor)} Floor`}
              />
              <InfoItem
                label="Room Type"
                value={
                  roomDetails.type.charAt(0).toUpperCase() +
                  roomDetails.type.slice(1) +
                  " Sharing"
                }
              />
              <div>
                <p className="text-sm text-gray-500 mb-2">Amenities</p>
                <div className="flex flex-wrap gap-2">
                  {roomDetails.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Roommates */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Roommates</h2>
            </div>
            <div className="p-6">
              {roomDetails.roommates.length > 0 ? (
                <div className="space-y-4">
                  {roomDetails.roommates.map((roommate, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                    >
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-lg">
                          {roommate.name.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">
                          {roommate.name}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {roommate.rollNumber} • {roommate.branch}
                        </p>
                      </div>
                      <a
                        href={`tel:${roommate.phone}`}
                        className="p-2 bg-green-50 rounded-lg text-green-600 hover:bg-green-100"
                      >
                        <PhoneIcon className="w-5 h-5" />
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <UserGroupIcon className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                  <p>No roommates assigned</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === "complaints" && (
        <div className="space-y-4">
          {/* New Complaint Button */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowComplaintForm(!showComplaintForm)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              + New Complaint
            </button>
          </div>

          {/* Complaints List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">
                My Complaints
              </h2>
            </div>
            <div className="divide-y divide-gray-100">
              {complaints.map((complaint) => {
                const Icon = getCategoryIcon(complaint.category);
                return (
                  <div
                    key={complaint.id}
                    className="p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Icon className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium text-gray-900">
                            {complaint.title}
                          </h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                              complaint.status,
                            )}`}
                          >
                            {complaint.status === "in-progress"
                              ? "In Progress"
                              : complaint.status.charAt(0).toUpperCase() +
                                complaint.status.slice(1)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {complaint.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <CalendarDaysIcon className="w-4 h-4" />
                            Created: {complaint.createdAt}
                          </span>
                          {complaint.resolvedAt && (
                            <span className="flex items-center gap-1">
                              <CheckCircleIcon className="w-4 h-4 text-green-500" />
                              Resolved: {complaint.resolvedAt}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "mess" && (
        <div className="space-y-6">
          {/* Today's Menu Highlight */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-4">
              Today's Menu - {today}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <MealCard title="Breakfast" items={todayMenu.breakfast} />
              <MealCard title="Lunch" items={todayMenu.lunch} />
              <MealCard title="Snacks" items={todayMenu.snacks} />
              <MealCard title="Dinner" items={todayMenu.dinner} />
            </div>
          </div>

          {/* Weekly Menu */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">
                Weekly Mess Menu
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Day
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Breakfast
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Lunch
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Snacks
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Dinner
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {messMenu.map((menu, index) => (
                    <tr
                      key={index}
                      className={`hover:bg-gray-50 ${menu.day === today ? "bg-blue-50" : ""}`}
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {menu.day}
                        {menu.day === today && (
                          <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                            Today
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {menu.breakfast}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {menu.lunch}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {menu.snacks}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {menu.dinner}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper Components
const InfoItem: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
    <span className="text-sm text-gray-500">{label}</span>
    <span className="font-medium text-gray-900">{value}</span>
  </div>
);

const MealCard: React.FC<{ title: string; items: string }> = ({
  title,
  items,
}) => (
  <div className="bg-white/20 backdrop-blur rounded-lg p-3">
    <h4 className="font-medium text-sm mb-1">{title}</h4>
    <p className="text-xs text-white/80">{items}</p>
  </div>
);

const getOrdinalSuffix = (n: number): string => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
};

export default Hostel;
