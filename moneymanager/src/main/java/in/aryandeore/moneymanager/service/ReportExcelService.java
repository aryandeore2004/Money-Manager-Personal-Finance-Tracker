
package in.aryandeore.moneymanager.service;

import in.aryandeore.moneymanager.dto.CategoryBreakdownDTO;
import in.aryandeore.moneymanager.dto.ExpenseDTO;
import in.aryandeore.moneymanager.dto.IncomeDTO;
import in.aryandeore.moneymanager.dto.ReportSummaryDTO;
import in.aryandeore.moneymanager.entity.ProfileEntity;

import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class ReportExcelService {

    private final ReportService reportService;
    private final EmailService emailService;
    private final ProfileService profileService;

    // Generate combined Excel report
    public byte[] generateReportExcel(
            LocalDate startDate,
            LocalDate endDate) throws IOException {

        ReportSummaryDTO report =
                reportService.getReportSummary(startDate, endDate);

        try (Workbook workbook = new XSSFWorkbook();
             ByteArrayOutputStream outputStream =
                     new ByteArrayOutputStream()) {

            createSummarySheet(workbook, report);
            createIncomeSheet(workbook, report);
            createExpenseSheet(workbook, report);
            createCategorySheet(workbook, report);

            workbook.write(outputStream);

            return outputStream.toByteArray();
        }
    }

    // Send the generated Excel report to the logged-in user
    public void emailReport(
            LocalDate startDate,
            LocalDate endDate) throws IOException, MessagingException {

        // Get authenticated user's profile
        ProfileEntity profile = profileService.getCurrentProfile();

        // Generate the same four-sheet Excel report
        byte[] excelData =
                generateReportExcel(startDate, endDate);

        // Send attachment to the registered email address
        emailService.sendEmailWithAttachment(
                profile.getEmail(),
                "Your Money Manager Financial Report",
                "Hello,\n\n"
                        + "Please find your financial report attached.\n\n"
                        + "Report Period: " + startDate
                        + " to " + endDate
                        + "\n\nRegards,\nMoney Manager Team",
                excelData,
                "financial_report.xlsx"
        );
    }

    private void createSummarySheet(
            Workbook workbook,
            ReportSummaryDTO report) {

        Sheet sheet = workbook.createSheet("Summary");

        Row header = sheet.createRow(0);
        header.createCell(0).setCellValue("Financial Report");

        createRow(sheet, 2, "Start Date",
                report.getStartDate().toString());

        createRow(sheet, 3, "End Date",
                report.getEndDate().toString());

        createRow(sheet, 5, "Total Income",
                report.getTotalIncome().doubleValue());

        createRow(sheet, 6, "Total Expense",
                report.getTotalExpense().doubleValue());

        createRow(sheet, 7, "Net Balance",
                report.getNetBalance().doubleValue());

        createRow(sheet, 8, "Savings Rate",
                report.getSavingsRate() != null
                        ? report.getSavingsRate().doubleValue()
                        : 0.0);

        createRow(sheet, 10, "Income Transactions",
                report.getIncomeCount());

        createRow(sheet, 11, "Expense Transactions",
                report.getExpenseCount());

        autoSize(sheet, 2);
    }

    private void createIncomeSheet(
            Workbook workbook,
            ReportSummaryDTO report) {

        Sheet sheet = workbook.createSheet("Income");

        String[] headers = {
                "ID", "Name", "Category", "Amount", "Date"
        };

        createHeaders(sheet, headers);

        int rowIndex = 1;

        for (IncomeDTO income : report.getIncomes()) {

            Row row = sheet.createRow(rowIndex++);

            row.createCell(0).setCellValue(income.getId());
            row.createCell(1).setCellValue(income.getName());
            row.createCell(2).setCellValue(income.getCategoryName());
            row.createCell(3).setCellValue(
                    income.getAmount().doubleValue());
            row.createCell(4).setCellValue(
                    income.getDate().toString());
        }

        autoSize(sheet, headers.length);
    }

    private void createExpenseSheet(
            Workbook workbook,
            ReportSummaryDTO report) {

        Sheet sheet = workbook.createSheet("Expenses");

        String[] headers = {
                "ID", "Name", "Category", "Amount", "Date"
        };

        createHeaders(sheet, headers);

        int rowIndex = 1;

        for (ExpenseDTO expense : report.getExpenses()) {

            Row row = sheet.createRow(rowIndex++);

            row.createCell(0).setCellValue(expense.getId());
            row.createCell(1).setCellValue(expense.getName());
            row.createCell(2).setCellValue(expense.getCategoryName());
            row.createCell(3).setCellValue(
                    expense.getAmount().doubleValue());
            row.createCell(4).setCellValue(
                    expense.getDate().toString());
        }

        autoSize(sheet, headers.length);
    }

    private void createCategorySheet(
            Workbook workbook,
            ReportSummaryDTO report) {

        Sheet sheet = workbook.createSheet("Category Breakdown");

        String[] headers = {
                "Category", "Type", "Transaction Count", "Total Amount"
        };

        createHeaders(sheet, headers);

        int rowIndex = 1;

        for (CategoryBreakdownDTO category :
                report.getCategoryBreakdown()) {

            Row row = sheet.createRow(rowIndex++);

            row.createCell(0).setCellValue(
                    category.getCategoryName());

            row.createCell(1).setCellValue(
                    category.getType());

            row.createCell(2).setCellValue(
                    category.getTransactionCount());

            row.createCell(3).setCellValue(
                    category.getTotalAmount().doubleValue());
        }

        autoSize(sheet, headers.length);
    }

    private void createHeaders(
            Sheet sheet,
            String[] headers) {

        Row headerRow = sheet.createRow(0);

        for (int i = 0; i < headers.length; i++) {
            headerRow.createCell(i).setCellValue(headers[i]);
        }

        sheet.createFreezePane(0, 1);
    }

    private void createRow(
            Sheet sheet,
            int rowIndex,
            String label,
            String value) {

        Row row = sheet.createRow(rowIndex);
        row.createCell(0).setCellValue(label);
        row.createCell(1).setCellValue(value);
    }

    private void createRow(
            Sheet sheet,
            int rowIndex,
            String label,
            double value) {

        Row row = sheet.createRow(rowIndex);
        row.createCell(0).setCellValue(label);
        row.createCell(1).setCellValue(value);
    }

    private void createRow(
            Sheet sheet,
            int rowIndex,
            String label,
            long value) {

        Row row = sheet.createRow(rowIndex);
        row.createCell(0).setCellValue(label);
        row.createCell(1).setCellValue(value);
    }

    private void autoSize(Sheet sheet, int columns) {

        for (int i = 0; i < columns; i++) {
            sheet.autoSizeColumn(i);
        }
    }
}
