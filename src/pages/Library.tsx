import React, { useState } from "react";
import {
  BookOpenIcon,
  MagnifyingGlassIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ArrowPathIcon,
  QueueListIcon,
  BookmarkIcon,
  CurrencyRupeeIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";

interface BorrowedBook {
  id: number;
  title: string;
  author: string;
  isbn: string;
  borrowedDate: string;
  dueDate: string;
  status: "active" | "overdue" | "returned";
  renewsLeft: number;
}

interface BookSearchResult {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  available: number;
  total: number;
  location: string;
}

// Demo data
const borrowedBooks: BorrowedBook[] = [
  {
    id: 1,
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    isbn: "978-0262033848",
    borrowedDate: "Jan 10, 2026",
    dueDate: "Feb 10, 2026",
    status: "active",
    renewsLeft: 2,
  },
  {
    id: 2,
    title: "Clean Code: A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    isbn: "978-0132350884",
    borrowedDate: "Jan 05, 2026",
    dueDate: "Jan 20, 2026",
    status: "overdue",
    renewsLeft: 0,
  },
  {
    id: 3,
    title: "Design Patterns: Elements of Reusable Object-Oriented Software",
    author: "Gang of Four",
    isbn: "978-0201633610",
    borrowedDate: "Dec 15, 2025",
    dueDate: "Dec 30, 2025",
    status: "returned",
    renewsLeft: 0,
  },
];

const popularBooks: BookSearchResult[] = [
  {
    id: 1,
    title: "Data Structures and Algorithms Made Easy",
    author: "Narasimha Karumanchi",
    isbn: "978-8192107547",
    category: "Computer Science",
    available: 3,
    total: 10,
    location: "Shelf A-12",
  },
  {
    id: 2,
    title: "Operating System Concepts",
    author: "Abraham Silberschatz",
    isbn: "978-1118063330",
    category: "Computer Science",
    available: 5,
    total: 8,
    location: "Shelf A-15",
  },
  {
    id: 3,
    title: "Computer Networks",
    author: "Andrew S. Tanenbaum",
    isbn: "978-0132126953",
    category: "Computer Science",
    available: 2,
    total: 6,
    location: "Shelf A-18",
  },
  {
    id: 4,
    title: "Database System Concepts",
    author: "Abraham Silberschatz",
    isbn: "978-0073523323",
    category: "Computer Science",
    available: 4,
    total: 7,
    location: "Shelf A-20",
  },
];

const Library: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"borrowed" | "search" | "fines">(
    "borrowed",
  );
  const [searchQuery, setSearchQuery] = useState("");

  const activeBooks = borrowedBooks.filter((b) => b.status === "active").length;
  const overdueBooks = borrowedBooks.filter(
    (b) => b.status === "overdue",
  ).length;
  const totalFine = overdueBooks * 10; // ₹10 per overdue book per day

  const getStatusColor = (status: BorrowedBook["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 border-green-200";
      case "overdue":
        return "bg-red-100 text-red-700 border-red-200";
      case "returned":
        return "bg-gray-100 text-gray-500 border-gray-200";
    }
  };

  const getDaysRemaining = (dueDateStr: string) => {
    const dueDate = new Date(dueDateStr);
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Library</h1>
        <p className="text-gray-500 mt-1">
          Browse books, view borrowed items, and check fines
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <BookOpenIcon className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{activeBooks}</span>
          </div>
          <p className="mt-2 text-blue-100 text-sm">Books Borrowed</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <ExclamationTriangleIcon className="w-8 h-8 text-red-500" />
            <span className="text-3xl font-bold text-gray-900">
              {overdueBooks}
            </span>
          </div>
          <p className="mt-2 text-gray-500 text-sm">Overdue Books</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <CurrencyRupeeIcon className="w-8 h-8 text-orange-500" />
            <span className="text-3xl font-bold text-gray-900">
              ₹{totalFine}
            </span>
          </div>
          <p className="mt-2 text-gray-500 text-sm">Pending Fine</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <QueueListIcon className="w-8 h-8 text-purple-500" />
            <span className="text-3xl font-bold text-gray-900">5</span>
          </div>
          <p className="mt-2 text-gray-500 text-sm">Max Borrow Limit</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border border-gray-200 w-fit">
        <button
          onClick={() => setActiveTab("borrowed")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "borrowed"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Borrowed Books
        </button>
        <button
          onClick={() => setActiveTab("search")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "search"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Search Catalog
        </button>
        <button
          onClick={() => setActiveTab("fines")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "fines"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Fines & History
        </button>
      </div>

      {activeTab === "borrowed" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">
              My Borrowed Books
            </h2>
          </div>
          <div className="divide-y divide-gray-100">
            {borrowedBooks.map((book) => {
              const daysLeft = getDaysRemaining(book.dueDate);
              return (
                <div
                  key={book.id}
                  className="p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <BookOpenIcon className="w-8 h-8 text-gray-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {book.title}
                        </h3>
                        <p className="text-sm text-gray-500">
                          by {book.author}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          ISBN: {book.isbn}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <CalendarDaysIcon className="w-4 h-4" />
                            Borrowed: {book.borrowedDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <ClockIcon className="w-4 h-4" />
                            Due: {book.dueDate}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {book.status === "active" && (
                        <div
                          className={`text-center px-3 py-2 rounded-lg ${
                            daysLeft <= 3
                              ? "bg-red-50 text-red-600"
                              : daysLeft <= 7
                                ? "bg-yellow-50 text-yellow-600"
                                : "bg-green-50 text-green-600"
                          }`}
                        >
                          <p className="text-xs">Days Left</p>
                          <p className="font-bold text-lg">{daysLeft}</p>
                        </div>
                      )}
                      <div className="flex flex-col gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            book.status,
                          )}`}
                        >
                          {book.status.charAt(0).toUpperCase() +
                            book.status.slice(1)}
                        </span>
                        {book.status === "active" && book.renewsLeft > 0 && (
                          <button className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100">
                            <ArrowPathIcon className="w-3 h-3" />
                            Renew ({book.renewsLeft} left)
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === "search" && (
        <div className="space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, author, or ISBN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          {/* Popular Books */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">
                Popular Books
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
              {popularBooks.map((book) => (
                <div
                  key={book.id}
                  className="flex items-start gap-4 p-4 border border-gray-100 rounded-xl hover:border-blue-200 hover:bg-blue-50/30 transition-all"
                >
                  <div className="w-14 h-18 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpenIcon className="w-7 h-7 text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 text-sm">
                      {book.title}
                    </h3>
                    <p className="text-xs text-gray-500">by {book.author}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-600">
                        {book.category}
                      </span>
                      <span className="text-xs text-gray-400">
                        {book.location}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span
                        className={`text-xs font-medium ${
                          book.available > 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {book.available > 0
                          ? `${book.available}/${book.total} Available`
                          : "Not Available"}
                      </span>
                      <button
                        className={`text-xs px-3 py-1 rounded-full font-medium ${
                          book.available > 0
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-200 text-gray-400 cursor-not-allowed"
                        }`}
                        disabled={book.available === 0}
                      >
                        {book.available > 0 ? "Reserve" : "Waitlist"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "fines" && (
        <div className="space-y-6">
          {/* Fine Summary */}
          {totalFine > 0 && (
            <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100">Total Pending Fine</p>
                  <p className="text-4xl font-bold mt-1">₹{totalFine}</p>
                  <p className="text-red-100 text-sm mt-2">
                    Please return overdue books and pay fines at the library
                    counter
                  </p>
                </div>
                <button className="px-6 py-3 bg-white text-red-600 rounded-xl font-medium hover:bg-red-50 transition-colors">
                  Pay Fine
                </button>
              </div>
            </div>
          )}

          {/* Fine Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">
                Fine Details
              </h2>
            </div>
            <div className="divide-y divide-gray-100">
              {borrowedBooks
                .filter((b) => b.status === "overdue")
                .map((book) => {
                  const overdueDays = Math.abs(getDaysRemaining(book.dueDate));
                  const fine = overdueDays * 10;
                  return (
                    <div key={book.id} className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900">
                            {book.title}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Overdue by {overdueDays} days (₹10/day)
                          </p>
                        </div>
                        <span className="text-xl font-bold text-red-600">
                          ₹{fine}
                        </span>
                      </div>
                    </div>
                  );
                })}
              {borrowedBooks.filter((b) => b.status === "overdue").length ===
                0 && (
                <div className="p-8 text-center text-gray-500">
                  <CheckCircleIcon className="w-12 h-12 mx-auto text-green-500 mb-3" />
                  <p className="font-medium text-gray-900">No pending fines!</p>
                  <p className="text-sm">
                    All your books are returned on time.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Library Info */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
            <h3 className="font-semibold text-blue-800 mb-3">Library Rules</h3>
            <ul className="space-y-2 text-sm text-blue-700">
              <li className="flex items-center gap-2">
                <BookmarkIcon className="w-4 h-4" />
                Maximum 5 books can be borrowed at a time
              </li>
              <li className="flex items-center gap-2">
                <ClockIcon className="w-4 h-4" />
                Book lending period is 30 days
              </li>
              <li className="flex items-center gap-2">
                <ArrowPathIcon className="w-4 h-4" />
                Each book can be renewed twice if no reservations
              </li>
              <li className="flex items-center gap-2">
                <CurrencyRupeeIcon className="w-4 h-4" />
                Late return fine is ₹10 per day per book
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Library;
