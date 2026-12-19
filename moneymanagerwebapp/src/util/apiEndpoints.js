export const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1.0";

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

export const API_ENDPOINTS = {
  LOGIN: "/login",
  REGISTER: "/register",
  GET_USER_INFO: "/profile",

  GET_ALL_CATEGORIES: "/categories",
  ADD_CATEGORY: "/categories",
  UPDATE_CATEGORY: (categoryId) => `/categories/${categoryId}`,
  DELETE_CATEGORY: (categoryId) => `/categories/${categoryId}`,

  GET_ALL_INCOMES: "/incomes",
  CATEGORY_BY_TYPE: (type) => `/categories/${type}`,
  ADD_INCOME: "/incomes",
  UPDATE_INCOME: (incomeId) => `/incomes/${incomeId}`,
  DELETE_INCOME: (incomeId) => `/incomes/${incomeId}`,
  INCOME_EXCEL_DOWNLOAD: "/excel/download/income",
  EMAIL_INCOME: "/email/income-excel",

  GET_ALL_EXPENSE: "/expenses",
  ADD_EXPENSE: "/expenses",
  UPDATE_EXPENSE: (expenseId) => `/expenses/${expenseId}`,
  DELETE_EXPENSE: (expenseId) => `/expenses/${expenseId}`,
  EXPENSE_EXCEL_DOWNLOAD: "/excel/download/expense",
  EMAIL_EXPENSE: "/email/expense-excel",

  APPLY_FILTERS: "/filter",
  DASHBOARD_DATA: "/dashboard",

  // Financial Reports
  REPORT_SUMMARY: "/reports/summary",
  REPORT_INCOME: "/reports/income",
  REPORT_EXPENSE: "/reports/expense",
  REPORT_EXCEL_DOWNLOAD: "/reports/export",
  EMAIL_REPORT: "/reports/email",

  UPLOAD_IMAGE: `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
};
