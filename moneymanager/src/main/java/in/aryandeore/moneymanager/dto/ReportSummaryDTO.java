package in.aryandeore.moneymanager.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReportSummaryDTO {

    private LocalDate startDate;
    private LocalDate endDate;

    private BigDecimal totalIncome;
    private BigDecimal totalExpense;
    private BigDecimal netBalance;

    // Null when there is no income in the selected period.
    private BigDecimal savingsRate;

    private long incomeCount;
    private long expenseCount;

    private List<IncomeDTO> incomes;
    private List<ExpenseDTO> expenses;

    private List<CategoryBreakdownDTO> categoryBreakdown;
}
