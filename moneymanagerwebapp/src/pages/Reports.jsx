import { useEffect, useState } from "react";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  RefreshCw,
  CalendarDays,
  Download,
  Mail,
  FileSpreadsheet,
} from "lucide-react";

import Dashboard from "../components/Dashboard.jsx";
import CustomPieChart from "../components/CustomPieChart.jsx";

import { useUser } from "../hooks/useUser.jsx";

import {
  getReportSummary,
  downloadReportExcel,
  emailReport,
} from "../util/reportService.js";

// ========================================
// CHART COLOR THEMES
// ========================================

const SUMMARY_COLORS = ["#15803D", "#B91C1C"];

// Income: Emerald and Teal
const INCOME_COLORS = [
  "#059669",
  "#0D9488",
  "#14B8A6",
  "#2DD4BF",
  "#65A30D",
  "#84CC16",
  "#10B981",
  "#047857",
];

// Expenses: Purple, Violet and Orange
const EXPENSE_COLORS = [
  "#7C3AED",
  "#9333EA",
  "#A855F7",
  "#C026D3",
  "#EA580C",
  "#F59E0B",
  "#D946EF",
  "#6D28D9",
];

// ========================================
// DATE UTILITIES
// ========================================

const getCurrentMonthDates = () => {
  const now = new Date();

  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);

  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  return {
    startDate: formatDate(firstDay),
    endDate: formatDate(lastDay),
  };
};

// ========================================
// CURRENCY FORMATTING
// ========================================

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
};

// ========================================
// DATE FORMATTING
// ========================================

const formatDisplayDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// ========================================
// ERROR MESSAGE
// ========================================

const getErrorMessage = (err, fallback) => {
  const data = err.response?.data;

  if (typeof data === "string") {
    return data;
  }

  if (data instanceof Blob) {
    return fallback;
  }

  return data?.message || err.message || fallback;
};

// ========================================
// REPORTS COMPONENT
// ========================================

const Reports = () => {
  useUser();

  const initialDates = getCurrentMonthDates();

  const [startDate, setStartDate] = useState(initialDates.startDate);

  const [endDate, setEndDate] = useState(initialDates.endDate);

  const [report, setReport] = useState(null);

  const [loading, setLoading] = useState(false);

  const [actionLoading, setActionLoading] = useState("");

  const [error, setError] = useState("");

  const [actionMessage, setActionMessage] = useState({
    type: "",
    text: "",
  });

  // ========================================
  // FETCH REPORT
  // ========================================

  const fetchReport = async () => {
    if (!startDate || !endDate) {
      setError("Please select both dates.");
      return;
    }

    if (startDate > endDate) {
      setError("Start date cannot be after end date.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setActionMessage({ type: "", text: "" });

      const data = await getReportSummary(startDate, endDate);

      setReport(data);
    } catch (err) {
      console.error("Report fetching error:", err);

      setError(getErrorMessage(err, "Unable to load financial report."));

      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  // Load report initially
  useEffect(() => {
    fetchReport();
  }, []);

  // ========================================
  // DOWNLOAD EXCEL
  // ========================================

  const handleDownloadExcel = async () => {
    if (!report) {
      setActionMessage({
        type: "error",
        text: "Generate a report before downloading.",
      });
      return;
    }

    try {
      setActionLoading("download");

      setActionMessage({
        type: "",
        text: "",
      });

      const excelData = await downloadReportExcel(startDate, endDate);

      const blob =
        excelData instanceof Blob
          ? excelData
          : new Blob([excelData], {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = `financial_report_${startDate}_to_${endDate}.xlsx`;

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);

      setActionMessage({
        type: "success",
        text: "Excel report downloaded successfully.",
      });
    } catch (err) {
      console.error("Excel download error:", err);

      setActionMessage({
        type: "error",
        text: getErrorMessage(err, "Unable to download Excel report."),
      });
    } finally {
      setActionLoading("");
    }
  };

  // ========================================
  // EMAIL REPORT
  // ========================================

  const handleEmailReport = async () => {
    if (!report) {
      setActionMessage({
        type: "error",
        text: "Generate a report before sending email.",
      });
      return;
    }

    try {
      setActionLoading("email");

      setActionMessage({
        type: "",
        text: "",
      });

      const response = await emailReport(startDate, endDate);

      setActionMessage({
        type: "success",
        text:
          typeof response === "string"
            ? response
            : "Financial report sent successfully to your registered email.",
      });
    } catch (err) {
      console.error("Email report error:", err);

      setActionMessage({
        type: "error",
        text: getErrorMessage(err, "Unable to send the report email."),
      });
    } finally {
      setActionLoading("");
    }
  };

  // ========================================
  // SUMMARY CARDS
  // ========================================

  const summaryCards = [
    {
      title: "Total Income",
      amount: report?.totalIncome,
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Total Expenses",
      amount: report?.totalExpense,
      icon: TrendingDown,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      title: "Net Balance",
      amount: report?.netBalance,
      icon: Wallet,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Savings Rate",
      amount: report?.savingsRate,
      icon: PiggyBank,
      color: "text-purple-600",
      bg: "bg-purple-50",
      percentage: true,
    },
  ];

  // ========================================
  // CHART DATA
  // ========================================

  const comparisonData = [
    {
      name: "Income",
      amount: Number(report?.totalIncome) || 0,
    },
    {
      name: "Expenses",
      amount: Number(report?.totalExpense) || 0,
    },
  ];

  const categoryBreakdown = report?.categoryBreakdown || [];

  const incomeCategoryData = categoryBreakdown
    .filter((item) => item.type === "INCOME")
    .map((item) => ({
      name: item.categoryName || "Uncategorized",
      amount: Number(item.totalAmount) || 0,
    }));

  const expenseCategoryData = categoryBreakdown
    .filter((item) => item.type === "EXPENSE")
    .map((item) => ({
      name: item.categoryName || "Uncategorized",
      amount: Number(item.totalAmount) || 0,
    }));

  const hasTransactions =
    (Number(report?.totalIncome) || 0) > 0 ||
    (Number(report?.totalExpense) || 0) > 0;

  // ========================================
  // UI
  // ========================================

  return (
    <Dashboard activeMenu="Reports">
      <div className="p-5 md:p-8 space-y-6">
        {/* PAGE HEADER */}

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Financial Reports
          </h1>

          <p className="text-gray-500 mt-2">
            Analyze your income, expenses and savings.
          </p>
        </div>

        {/* DATE FILTER */}

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <CalendarDays className="text-purple-600" />

            <h2 className="font-semibold text-gray-800">
              Select Report Period
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Start Date
              </label>

              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">
                End Date
              </label>

              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={fetchReport}
                disabled={loading}
                className="w-full bg-purple-700 hover:bg-purple-800 text-white rounded-lg p-3 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <RefreshCw size={18} />

                {loading ? "Loading..." : "Generate Report"}
              </button>
            </div>
          </div>
        </div>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
            {error}
          </div>
        )}

        {/* REPORT ACTION BUTTONS */}

        <div className="flex flex-col sm:flex-row justify-end gap-3">
          <button
            onClick={handleDownloadExcel}
            disabled={!report || loading || actionLoading !== ""}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-purple-600 text-purple-700 hover:bg-purple-50 disabled:opacity-50"
          >
            <Download size={18} />

            {actionLoading === "download" ? "Downloading..." : "Download Excel"}
          </button>

          <button
            onClick={handleEmailReport}
            disabled={!report || loading || actionLoading !== ""}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-purple-700 text-white hover:bg-purple-800 disabled:opacity-50"
          >
            <Mail size={18} />

            {actionLoading === "email" ? "Sending..." : "Email Report"}
          </button>
        </div>

        {/* ACTION MESSAGE */}

        {actionMessage.text && (
          <div
            className={`p-3 rounded-lg ${
              actionMessage.type === "success"
                ? "bg-green-50 text-green-700 border border-green-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {actionMessage.text}
          </div>
        )}

        {/* LOADING */}

        {loading && (
          <div className="bg-white rounded-xl p-8 text-center text-gray-500">
            Loading financial report...
          </div>
        )}

        {/* REPORT CONTENT */}

        {report && !loading && (
          <>
            {/* SUMMARY CARDS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {summaryCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.title}
                    className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-gray-500 text-sm">{card.title}</p>

                        <h2 className="text-xl font-bold text-gray-800 mt-3">
                          {card.percentage
                            ? card.amount == null
                              ? "N/A"
                              : `${Number(card.amount).toFixed(2)}%`
                            : formatCurrency(card.amount)}
                        </h2>
                      </div>

                      <div
                        className={`${card.bg} ${card.color} p-3 rounded-xl`}
                      >
                        <Icon size={24} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* TRANSACTION COUNTS */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <p className="text-gray-500 text-sm">Income Transactions</p>

                <h2 className="text-2xl font-bold mt-2 text-green-600">
                  {report.incomeCount}
                </h2>
              </div>

              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <p className="text-gray-500 text-sm">Expense Transactions</p>

                <h2 className="text-2xl font-bold mt-2 text-red-600">
                  {report.expenseCount}
                </h2>
              </div>
            </div>

            {/* CHARTS */}

            {hasTransactions ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* INCOME VS EXPENSE */}

                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                  <h2 className="text-lg font-semibold text-gray-800 mb-3">
                    Income vs Expenses
                  </h2>

                  <CustomPieChart
                    data={comparisonData}
                    label="Total Income"
                    totalAmount={formatCurrency(report.totalIncome)}
                    colors={SUMMARY_COLORS}
                    showTextAnchor={true}
                  />
                </div>

                {/* INCOME CATEGORY */}

                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                  <h2 className="text-lg font-semibold text-gray-800 mb-3">
                    Income by Category
                  </h2>

                  {incomeCategoryData.length > 0 ? (
                    <CustomPieChart
                      data={incomeCategoryData}
                      label="Total Income"
                      totalAmount={formatCurrency(report.totalIncome)}
                      colors={INCOME_COLORS}
                      showTextAnchor={true}
                    />
                  ) : (
                    <div className="h-[380px] flex items-center justify-center text-gray-400">
                      No income category data available.
                    </div>
                  )}
                </div>

                {/* EXPENSE CATEGORY */}

                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 xl:col-span-2">
                  <h2 className="text-lg font-semibold text-gray-800 mb-3">
                    Expenses by Category
                  </h2>

                  {expenseCategoryData.length > 0 ? (
                    <div className="max-w-2xl mx-auto">
                      <CustomPieChart
                        data={expenseCategoryData}
                        label="Total Expenses"
                        totalAmount={formatCurrency(report.totalExpense)}
                        colors={EXPENSE_COLORS}
                        showTextAnchor={true}
                      />
                    </div>
                  ) : (
                    <div className="h-[250px] flex items-center justify-center text-gray-400">
                      No expense category data available.
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-100 p-10 text-center text-gray-400">
                No financial transactions found for this period.
              </div>
            )}

            {/* INCOME TRANSACTIONS TABLE */}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Income Transactions
              </h2>

              {report.incomes?.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600">
                      <tr>
                        <th className="p-3">Name</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Date</th>
                        <th className="p-3 text-right">Amount</th>
                      </tr>
                    </thead>

                    <tbody>
                      {report.incomes.map((income) => (
                        <tr
                          key={income.id}
                          className="border-b border-gray-100"
                        >
                          <td className="p-3 font-medium text-gray-800">
                            {income.name}
                          </td>

                          <td className="p-3 text-gray-600">
                            {income.categoryName}
                          </td>

                          <td className="p-3 text-gray-600">
                            {formatDisplayDate(income.date)}
                          </td>

                          <td className="p-3 text-right font-semibold text-green-600">
                            {formatCurrency(income.amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-center text-gray-400 py-8">
                  No income transactions found.
                </p>
              )}
            </div>

            {/* EXPENSE TRANSACTIONS TABLE */}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Expense Transactions
              </h2>

              {report.expenses?.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600">
                      <tr>
                        <th className="p-3">Name</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Date</th>
                        <th className="p-3 text-right">Amount</th>
                      </tr>
                    </thead>

                    <tbody>
                      {report.expenses.map((expense) => (
                        <tr
                          key={expense.id}
                          className="border-b border-gray-100"
                        >
                          <td className="p-3 font-medium text-gray-800">
                            {expense.name}
                          </td>

                          <td className="p-3 text-gray-600">
                            {expense.categoryName}
                          </td>

                          <td className="p-3 text-gray-600">
                            {formatDisplayDate(expense.date)}
                          </td>

                          <td className="p-3 text-right font-semibold text-red-600">
                            {formatCurrency(expense.amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-center text-gray-400 py-8">
                  No expense transactions found.
                </p>
              )}
            </div>

            {/* REPORT FOOTER */}

            <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-purple-800">
                <FileSpreadsheet size={22} />

                <div>
                  <p className="font-semibold">Financial Report</p>

                  <p className="text-sm text-purple-600">
                    {formatDisplayDate(startDate)} -{" "}
                    {formatDisplayDate(endDate)}
                  </p>
                </div>
              </div>

              <p className="text-sm text-purple-700">
                Your financial data is based on the selected period.
              </p>
            </div>
          </>
        )}
      </div>
    </Dashboard>
  );
};

export default Reports;
