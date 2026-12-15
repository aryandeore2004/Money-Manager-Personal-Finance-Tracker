import { API_ENDPOINTS } from "./apiEndpoints.js";
import axiosConfig from "./axiosConfig.jsx";

// 1. GET REPORT SUMMARY
export const getReportSummary = async (startDate, endDate) => {
  const response = await axiosConfig.get(API_ENDPOINTS.REPORT_SUMMARY, {
    params: { startDate, endDate },
  });

  return response.data;
};

// 2. GET INCOME REPORT
export const getIncomeReport = async (startDate, endDate) => {
  const response = await axiosConfig.get(API_ENDPOINTS.REPORT_INCOME, {
    params: { startDate, endDate },
  });

  return response.data;
};

// 3. GET EXPENSE REPORT
export const getExpenseReport = async (startDate, endDate) => {
  const response = await axiosConfig.get(API_ENDPOINTS.REPORT_EXPENSE, {
    params: { startDate, endDate },
  });

  return response.data;
};

// 4. DOWNLOAD COMBINED EXCEL REPORT
export const downloadReportExcel = async (startDate, endDate) => {
  const response = await axiosConfig.get(API_ENDPOINTS.REPORT_EXCEL_DOWNLOAD, {
    params: { startDate, endDate },
    responseType: "blob",
  });

  return response.data;
};

// 5. EMAIL COMBINED EXCEL REPORT
export const emailReport = async (startDate, endDate) => {
  const response = await axiosConfig.post(API_ENDPOINTS.EMAIL_REPORT, null, {
    params: { startDate, endDate },
  });

  return response.data;
};
