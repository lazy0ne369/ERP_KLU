import React, { useState } from "react";
import {
  TruckIcon,
  MapPinIcon,
  ClockIcon,
  CalendarIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  TicketIcon,
} from "@heroicons/react/24/outline";

interface Route {
  id: string;
  name: string;
  from: string;
  to: string;
  stops: string[];
  busNumber: string;
  timing: string;
  returnTiming: string;
  driver: string;
  contact: string;
  available: boolean;
}

const routes: Route[] = [
  {
    id: "1",
    name: "Route A - Vijayawada",
    from: "Vijayawada Bus Stand",
    to: "KL University",
    stops: ["Benz Circle", "NTR Circle", "Gunadala", "Gannavaram", "KL Gate"],
    busNumber: "KL-01",
    timing: "7:30 AM",
    returnTiming: "5:00 PM",
    driver: "Ramesh Kumar",
    contact: "9876543210",
    available: true,
  },
  {
    id: "2",
    name: "Route B - Guntur",
    from: "Guntur Bus Stand",
    to: "KL University",
    stops: ["Brodipet", "Arundelpet", "Mangalagiri", "KL Gate"],
    busNumber: "KL-02",
    timing: "7:00 AM",
    returnTiming: "5:00 PM",
    driver: "Suresh Babu",
    contact: "9876543211",
    available: true,
  },
  {
    id: "3",
    name: "Route C - Tenali",
    from: "Tenali",
    to: "KL University",
    stops: ["Tenali Stand", "Duggirala", "Mangalagiri", "KL Gate"],
    busNumber: "KL-03",
    timing: "7:15 AM",
    returnTiming: "5:00 PM",
    driver: "Venkat Rao",
    contact: "9876543212",
    available: false,
  },
  {
    id: "4",
    name: "Route D - Machilipatnam",
    from: "Machilipatnam",
    to: "KL University",
    stops: ["Machilipatnam Stand", "Gudivada", "Hanuman Junction", "KL Gate"],
    busNumber: "KL-04",
    timing: "6:30 AM",
    returnTiming: "5:00 PM",
    driver: "Krishna Murthy",
    contact: "9876543213",
    available: true,
  },
];

const Transport: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"routes" | "my-pass" | "track">(
    "routes",
  );
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);

  const myPass = {
    passNumber: "TP-2025-0456",
    route: "Route A - Vijayawada",
    busNumber: "KL-01",
    validFrom: "2025-01-01",
    validTo: "2025-06-30",
    pickupPoint: "Benz Circle",
    status: "Active",
    feesPaid: 15000,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Transportation
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your transport pass and track buses
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2">
          <TicketIcon className="h-5 w-5" />
          Apply for Pass
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <TruckIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Routes
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {routes.length}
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
                Active Buses
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {routes.filter((r) => r.available).length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <TicketIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                My Pass Status
              </p>
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                Active
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <CalendarIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Valid Until
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                Jun 2025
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
              { id: "routes", name: "Bus Routes", icon: TruckIcon },
              { id: "my-pass", name: "My Pass", icon: TicketIcon },
              { id: "track", name: "Track Bus", icon: MapPinIcon },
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
          {activeTab === "routes" && (
            <div className="space-y-4">
              {routes.map((route) => (
                <div
                  key={route.id}
                  onClick={() => setSelectedRoute(route)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedRoute?.id === route.id
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl ${
                          route.available
                            ? "bg-green-100 dark:bg-green-900/30"
                            : "bg-gray-100 dark:bg-gray-700"
                        }`}
                      >
                        <TruckIcon
                          className={`h-6 w-6 ${
                            route.available
                              ? "text-green-600 dark:text-green-400"
                              : "text-gray-400"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {route.name}
                          </h3>
                          <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 text-xs rounded">
                            {route.busNumber}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {route.from} → {route.to}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <ClockIcon className="h-4 w-4" />
                            Pickup: {route.timing}
                          </span>
                          <span className="flex items-center gap-1">
                            <ArrowPathIcon className="h-4 w-4" />
                            Return: {route.returnTiming}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPinIcon className="h-4 w-4" />
                            {route.stops.length} Stops
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {route.available ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          <CheckCircleIcon className="w-3.5 h-3.5 mr-1" />
                          Running
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                          <ExclamationTriangleIcon className="w-3.5 h-3.5 mr-1" />
                          Maintenance
                        </span>
                      )}
                    </div>
                  </div>

                  {selectedRoute?.id === route.id && (
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                        Route Stops
                      </h4>
                      <div className="flex flex-wrap items-center gap-2">
                        {route.stops.map((stop, idx) => (
                          <React.Fragment key={stop}>
                            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm">
                              {stop}
                            </span>
                            {idx < route.stops.length - 1 && (
                              <span className="text-gray-400">→</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">
                            Driver:
                          </span>
                          <span className="ml-2 text-gray-900 dark:text-white">
                            {route.driver}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">
                            Contact:
                          </span>
                          <span className="ml-2 text-gray-900 dark:text-white">
                            {route.contact}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === "my-pass" && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-white/20 rounded-xl">
                      <TruckIcon className="h-8 w-8" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Transport Pass</h2>
                      <p className="text-blue-100 text-sm">KL University</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-500 rounded-full text-sm font-medium">
                    {myPass.status}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-blue-100">Pass Number</span>
                    <span className="font-semibold">{myPass.passNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-100">Route</span>
                    <span className="font-semibold">{myPass.route}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-100">Bus Number</span>
                    <span className="font-semibold">{myPass.busNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-100">Pickup Point</span>
                    <span className="font-semibold">{myPass.pickupPoint}</span>
                  </div>
                  <div className="border-t border-white/20 pt-4 mt-4">
                    <div className="flex justify-between">
                      <span className="text-blue-100">Valid Period</span>
                      <span className="font-semibold">
                        {new Date(myPass.validFrom).toLocaleDateString()} -{" "}
                        {new Date(myPass.validTo).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between mt-2">
                      <span className="text-blue-100">Fees Paid</span>
                      <span className="font-semibold">
                        ₹{myPass.feesPaid.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/20">
                  <div className="flex items-center justify-center">
                    <div className="w-48 h-12 bg-white/90 rounded flex items-center justify-center">
                      <span className="text-gray-800 font-mono text-sm">
                        {myPass.passNumber}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-center gap-4">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                  Download Pass
                </button>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium">
                  Renew Pass
                </button>
              </div>
            </div>
          )}

          {activeTab === "track" && (
            <div className="space-y-6">
              <div className="bg-gray-100 dark:bg-gray-700 rounded-xl h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPinIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">
                    Live bus tracking coming soon
                  </p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">
                    GPS integration in progress
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Estimated Bus Arrivals
                </h3>
                <div className="space-y-3">
                  {routes
                    .filter((r) => r.available)
                    .map((route) => (
                      <div
                        key={route.id}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                            <TruckIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {route.busNumber} - {route.name}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Next Stop:{" "}
                              {
                                route.stops[
                                  Math.floor(Math.random() * route.stops.length)
                                ]
                              }
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900 dark:text-white">
                            {Math.floor(Math.random() * 15) + 5} mins
                          </p>
                          <p className="text-sm text-green-600 dark:text-green-400">
                            On Time
                          </p>
                        </div>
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

export default Transport;
