import React, { useState } from "react";
import {
  CreditCardIcon,
  BanknotesIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  ArrowDownTrayIcon,
  ReceiptPercentIcon,
  CalendarDaysIcon,
  CurrencyRupeeIcon,
} from "@heroicons/react/24/outline";

interface FeeItem {
  id: number;
  name: string;
  amount: number;
  dueDate: string;
  status: "paid" | "pending" | "overdue";
  paidDate?: string;
  transactionId?: string;
}

interface PaymentHistory {
  id: number;
  description: string;
  amount: number;
  date: string;
  transactionId: string;
  method: string;
  status: "success" | "failed" | "pending";
}

// Demo data
const feeStructure: FeeItem[] = [
  {
    id: 1,
    name: "Tuition Fee - Spring 2026",
    amount: 125000,
    dueDate: "Feb 15, 2026",
    status: "pending",
  },
  {
    id: 2,
    name: "Examination Fee - Spring 2026",
    amount: 3500,
    dueDate: "Feb 10, 2026",
    status: "pending",
  },
  {
    id: 3,
    name: "Hostel Fee - Spring 2026",
    amount: 45000,
    dueDate: "Feb 15, 2026",
    status: "pending",
  },
  {
    id: 4,
    name: "Tuition Fee - Fall 2025",
    amount: 125000,
    dueDate: "Aug 15, 2025",
    status: "paid",
    paidDate: "Aug 12, 2025",
    transactionId: "TXN2025081200123",
  },
  {
    id: 5,
    name: "Library Fee - Annual",
    amount: 5000,
    dueDate: "Jul 01, 2025",
    status: "paid",
    paidDate: "Jun 28, 2025",
    transactionId: "TXN2025062800089",
  },
];

const paymentHistory: PaymentHistory[] = [
  {
    id: 1,
    description: "Tuition Fee - Fall 2025",
    amount: 125000,
    date: "Aug 12, 2025",
    transactionId: "TXN2025081200123",
    method: "Net Banking",
    status: "success",
  },
  {
    id: 2,
    description: "Hostel Fee - Fall 2025",
    amount: 45000,
    date: "Aug 12, 2025",
    transactionId: "TXN2025081200124",
    method: "UPI",
    status: "success",
  },
  {
    id: 3,
    description: "Library Fee - Annual",
    amount: 5000,
    date: "Jun 28, 2025",
    transactionId: "TXN2025062800089",
    method: "Debit Card",
    status: "success",
  },
  {
    id: 4,
    description: "Examination Fee - Fall 2025",
    amount: 3500,
    date: "Sep 05, 2025",
    transactionId: "TXN2025090500056",
    method: "UPI",
    status: "success",
  },
];

const Fees: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"dues" | "history">("dues");

  const totalPending = feeStructure
    .filter((f) => f.status === "pending" || f.status === "overdue")
    .reduce((sum, f) => sum + f.amount, 0);

  const totalPaid = feeStructure
    .filter((f) => f.status === "paid")
    .reduce((sum, f) => sum + f.amount, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusStyles = (status: FeeItem["status"]) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-700 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "overdue":
        return "bg-red-100 text-red-700 border-red-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Fee Payments</h1>
        <p className="text-gray-500 mt-1">
          View and pay your academic and hostel fees
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm">Amount Due</p>
              <p className="text-3xl font-bold mt-1">
                {formatCurrency(totalPending)}
              </p>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">
              <ExclamationTriangleIcon className="w-8 h-8" />
            </div>
          </div>
          <button className="mt-4 w-full py-2 bg-white text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors">
            Pay Now
          </button>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Total Paid (This Year)</p>
              <p className="text-3xl font-bold mt-1">
                {formatCurrency(totalPaid)}
              </p>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">
              <CheckCircleIcon className="w-8 h-8" />
            </div>
          </div>
          <p className="mt-4 text-sm text-green-100">
            Last payment: Aug 12, 2025
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Next Due Date</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                Feb 10, 2026
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl">
              <CalendarDaysIcon className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-500 flex items-center gap-1">
            <ClockIcon className="w-4 h-4" />
            19 days remaining
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border border-gray-200 w-fit">
        <button
          onClick={() => setActiveTab("dues")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "dues"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Fee Dues
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "history"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Payment History
        </button>
      </div>

      {activeTab === "dues" ? (
        /* Fee Dues */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">
              Fee Structure
            </h2>
          </div>
          <div className="divide-y divide-gray-100">
            {feeStructure.map((fee) => (
              <div
                key={fee.id}
                className="p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-xl ${
                        fee.status === "paid"
                          ? "bg-green-50"
                          : fee.status === "overdue"
                            ? "bg-red-50"
                            : "bg-yellow-50"
                      }`}
                    >
                      {fee.status === "paid" ? (
                        <CheckCircleIcon className="w-6 h-6 text-green-600" />
                      ) : (
                        <CurrencyRupeeIcon
                          className={`w-6 h-6 ${
                            fee.status === "overdue"
                              ? "text-red-600"
                              : "text-yellow-600"
                          }`}
                        />
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{fee.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Due: {fee.dueDate}
                        {fee.paidDate && ` • Paid: ${fee.paidDate}`}
                      </p>
                      {fee.transactionId && (
                        <p className="text-xs text-gray-400 mt-1">
                          Transaction ID: {fee.transactionId}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900">
                        {formatCurrency(fee.amount)}
                      </p>
                    </div>
                    {fee.status !== "paid" ? (
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                        Pay Now
                      </button>
                    ) : (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusStyles(
                          fee.status,
                        )}`}
                      >
                        Paid
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Payment History */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Payment History
            </h2>
            <button className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
              <ArrowDownTrayIcon className="w-4 h-4" />
              Download Statement
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Transaction ID
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Date
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Method
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                    Receipt
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {paymentHistory.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {payment.description}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 font-mono">
                      {payment.transactionId}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 text-center">
                      {payment.date}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 text-center">
                      {payment.method}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                      {formatCurrency(payment.amount)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${
                          payment.status === "success"
                            ? "bg-green-100 text-green-700"
                            : payment.status === "failed"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {payment.status === "success" && (
                          <CheckCircleIcon className="w-3 h-3" />
                        )}
                        {payment.status.charAt(0).toUpperCase() +
                          payment.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-blue-600 hover:text-blue-700">
                        <ReceiptPercentIcon className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Payment Methods */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Payment Methods
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <PaymentMethodCard
            icon={CreditCardIcon}
            name="Credit/Debit Card"
            description="Visa, Mastercard, Rupay"
          />
          <PaymentMethodCard
            icon={BanknotesIcon}
            name="Net Banking"
            description="All major banks"
          />
          <PaymentMethodCard
            icon={DocumentTextIcon}
            name="UPI"
            description="Google Pay, PhonePe"
          />
          <PaymentMethodCard
            icon={BanknotesIcon}
            name="Challan"
            description="Bank counter payment"
          />
        </div>
      </div>
    </div>
  );
};

// Payment Method Card Component
const PaymentMethodCard: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  description: string;
}> = ({ icon: Icon, name, description }) => (
  <div className="border border-gray-200 rounded-xl p-4 hover:border-blue-200 hover:bg-blue-50/50 transition-all cursor-pointer">
    <Icon className="w-8 h-8 text-blue-600 mb-3" />
    <h4 className="font-medium text-gray-900">{name}</h4>
    <p className="text-sm text-gray-500">{description}</p>
  </div>
);

export default Fees;
