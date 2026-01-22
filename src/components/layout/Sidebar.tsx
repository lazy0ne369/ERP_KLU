import React, { Fragment, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Dialog, Transition } from "@headlessui/react";
import {
  HomeIcon,
  AcademicCapIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  XMarkIcon,
  ChevronDownIcon,
  ClipboardDocumentCheckIcon,
  UserGroupIcon,
  CreditCardIcon,
  BuildingOffice2Icon,
  BookmarkSquareIcon,
  ChartBarSquareIcon,
  DocumentTextIcon,
  TicketIcon,
  TruckIcon,
  ClipboardDocumentListIcon,
  UserCircleIcon,
  QuestionMarkCircleIcon,
  BellAlertIcon,
  DocumentCheckIcon,
  BeakerIcon,
  ChatBubbleLeftRightIcon,
  TrophyIcon,
  BriefcaseIcon,
  ComputerDesktopIcon,
  Cog6ToothIcon,
  NewspaperIcon,
  PresentationChartLineIcon,
} from "@heroicons/react/24/outline";

// Navigation structure with categories
const navigationGroups = [
  {
    name: "Main",
    items: [
      { name: "Home", href: "/dashboard", icon: HomeIcon },
      { name: "Profile", href: "/profile", icon: UserCircleIcon },
    ],
  },
  {
    name: "Academics",
    items: [
      {
        name: "Academic Registration",
        href: "/academic-registration",
        icon: ClipboardDocumentCheckIcon,
      },
      { name: "Courses", href: "/courses", icon: BookOpenIcon },
      { name: "Time Tables", href: "/timetable", icon: CalendarDaysIcon },
      {
        name: "Attendance",
        href: "/attendance",
        icon: ClipboardDocumentListIcon,
      },
      { name: "My CGPA", href: "/cgpa", icon: ChartBarSquareIcon },
    ],
  },
  {
    name: "Examinations",
    items: [
      { name: "Exam Section", href: "/exams", icon: DocumentTextIcon },
      { name: "Hallticket", href: "/hallticket", icon: TicketIcon },
      { name: "Quizzes", href: "/quizzes", icon: QuestionMarkCircleIcon },
    ],
  },
  {
    name: "Career & Development",
    items: [
      { name: "Career Choice", href: "/career", icon: BriefcaseIcon },
      { name: "CRT", href: "/crt", icon: ComputerDesktopIcon },
      { name: "Psychometric Tests", href: "/psychometric", icon: BeakerIcon },
      { name: "Clubs & Activities", href: "/clubs", icon: UserGroupIcon },
    ],
  },
  {
    name: "Finance & Payments",
    items: [
      { name: "Fee Payments", href: "/fees", icon: CreditCardIcon },
      { name: "Nodue", href: "/nodue", icon: DocumentCheckIcon },
    ],
  },
  {
    name: "Campus Services",
    items: [
      { name: "Hostel Management", href: "/hostel", icon: BuildingOffice2Icon },
      { name: "Library", href: "/library", icon: BookmarkSquareIcon },
      { name: "Transportation", href: "/transport", icon: TruckIcon },
    ],
  },
  {
    name: "Support",
    items: [
      {
        name: "Counselling",
        href: "/counselling",
        icon: ChatBubbleLeftRightIcon,
      },
      { name: "Feedback", href: "/feedback", icon: ChatBubbleLeftRightIcon },
      { name: "Ticketing Support", href: "/support", icon: BellAlertIcon },
    ],
  },
];

interface SidebarProps {
  mobile?: boolean;
  open?: boolean;
  onClose?: () => void;
}

const SidebarContent: React.FC = () => {
  const location = useLocation();
  const [expandedGroups, setExpandedGroups] = useState<string[]>([
    "Main",
    "Academics",
  ]);

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) =>
      prev.includes(groupName)
        ? prev.filter((g) => g !== groupName)
        : [...prev, groupName],
    );
  };

  return (
    <div className="flex grow flex-col gap-y-3 overflow-y-auto bg-gradient-to-b from-slate-900 to-slate-800 px-4 pb-4">
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center sticky top-0 bg-slate-900/95 backdrop-blur-sm z-10 -mx-4 px-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
            <AcademicCapIcon className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              KLERP
            </h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
              University Portal
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col mt-2">
        <div className="space-y-1">
          {navigationGroups.map((group) => {
            const isExpanded = expandedGroups.includes(group.name);
            const hasActiveItem = group.items.some(
              (item) => location.pathname === item.href,
            );

            return (
              <div key={group.name} className="mb-1">
                <button
                  onClick={() => toggleGroup(group.name)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all duration-200 ${
                    hasActiveItem
                      ? "text-blue-400 bg-blue-500/10"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
                  }`}
                >
                  <span>{group.name}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-200 ${isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                >
                  <div className="mt-1 space-y-0.5 pl-2">
                    {group.items.map((item) => {
                      const isActive = location.pathname === item.href;
                      return (
                        <NavLink
                          key={item.name}
                          to={item.href}
                          className={`group flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 ${
                            isActive
                              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                              : "text-slate-300 hover:bg-slate-700/70 hover:text-white"
                          }`}
                        >
                          <item.icon
                            className={`h-5 w-5 shrink-0 ${isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}
                          />
                          <span className="truncate">{item.name}</span>
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-auto pt-4 border-t border-slate-700/50">
          <NavLink
            to="/settings"
            className={`group flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
              location.pathname === "/settings"
                ? "bg-blue-600 text-white shadow-lg"
                : "text-slate-300 hover:bg-slate-700/70 hover:text-white"
            }`}
          >
            <Cog6ToothIcon className="h-5 w-5 text-slate-400 group-hover:text-slate-200" />
            <span>Settings</span>
          </NavLink>
        </div>

        <div className="mt-4 rounded-xl bg-gradient-to-r from-slate-700/50 to-slate-600/50 p-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center ring-2 ring-white/10">
              <span className="text-sm font-bold text-white">KL</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                KL University
              </p>
              <p className="text-xs text-slate-400">2025-26 Academic Year</p>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({
  mobile = false,
  open = false,
  onClose,
}) => {
  if (mobile) {
    return (
      <Transition.Root show={open} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50 lg:hidden"
          onClose={onClose || (() => {})}
        >
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                <Transition.Child
                  as={Fragment}
                  enter="ease-in-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in-out duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                    <button
                      type="button"
                      className="-m-2.5 p-2.5"
                      onClick={onClose}
                    >
                      <span className="sr-only">Close sidebar</span>
                      <XMarkIcon
                        className="h-6 w-6 text-white"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </Transition.Child>
                <SidebarContent />
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>
    );
  }

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
      <SidebarContent />
    </div>
  );
};

export default Sidebar;
