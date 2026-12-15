
package in.aryandeore.moneymanager.controller;

import in.aryandeore.moneymanager.dto.ExpenseDTO;
import in.aryandeore.moneymanager.dto.IncomeDTO;
import in.aryandeore.moneymanager.dto.ReportSummaryDTO;
import in.aryandeore.moneymanager.service.ReportService;
import in.aryandeore.moneymanager.service.ReportExcelService;

import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;
    private final ReportExcelService reportExcelService;

    // 1. Get complete report summary
    @GetMapping("/summary")
    public ResponseEntity<ReportSummaryDTO> getReportSummary(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) {

        return ResponseEntity.ok(
                reportService.getReportSummary(startDate, endDate)
        );
    }

    // 2. Get income transactions
    @GetMapping("/income")
    public ResponseEntity<List<IncomeDTO>> getIncomeReport(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) {

        return ResponseEntity.ok(
                reportService.getReportSummary(startDate, endDate).getIncomes()
        );
    }

    // 3. Get expense transactions
    @GetMapping("/expense")
    public ResponseEntity<List<ExpenseDTO>> getExpenseReport(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) {

        return ResponseEntity.ok(
                reportService.getReportSummary(startDate, endDate).getExpenses()
        );
    }

    // 4. Download combined Excel report
    @GetMapping("/export")
    public ResponseEntity<byte[]> exportReport(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) throws IOException {

        byte[] excelData =
                reportExcelService.generateReportExcel(startDate, endDate);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=financial_report.xlsx"
                )
                .contentType(MediaType.parseMediaType(
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                ))
                .body(excelData);
    }

    // 5. Email combined Excel report
    @PostMapping("/email")
    public ResponseEntity<String> emailReport(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) throws IOException, MessagingException {

        reportExcelService.emailReport(startDate, endDate);

        return ResponseEntity.ok(
                "Financial report has been sent to your registered email address."
        );
    }
}
