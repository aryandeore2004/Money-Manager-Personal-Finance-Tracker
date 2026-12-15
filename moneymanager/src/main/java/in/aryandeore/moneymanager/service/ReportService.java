
package in.aryandeore.moneymanager.service;

import in.aryandeore.moneymanager.dto.CategoryBreakdownDTO;
import in.aryandeore.moneymanager.dto.ExpenseDTO;
import in.aryandeore.moneymanager.dto.IncomeDTO;
import in.aryandeore.moneymanager.dto.ReportSummaryDTO;
import in.aryandeore.moneymanager.entity.ExpenseEntity;
import in.aryandeore.moneymanager.entity.IncomeEntity;
import in.aryandeore.moneymanager.entity.ProfileEntity;
import in.aryandeore.moneymanager.repository.ExpenseRepository;
import in.aryandeore.moneymanager.repository.IncomeRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReportService {

    private final IncomeRepository incomeRepository;
    private final ExpenseRepository expenseRepository;
    private final ProfileService profileService;

    public ReportSummaryDTO getReportSummary(
            LocalDate startDate,
            LocalDate endDate) {

        validateDates(startDate, endDate);

        ProfileEntity profile = profileService.getCurrentProfile();
        Long profileId = profile.getId();

        List<IncomeEntity> incomeEntities =
                incomeRepository.findByProfileIdAndDateBetween(
                        profileId, startDate, endDate);

        List<ExpenseEntity> expenseEntities =
                expenseRepository.findByProfileIdAndDateBetween(
                        profileId, startDate, endDate);

        List<IncomeDTO> incomes = incomeEntities.stream()
                .map(this::toIncomeDTO)
                .sorted(Comparator.comparing(
                        IncomeDTO::getDate,
                        Comparator.nullsLast(Comparator.reverseOrder())))
                .toList();

        List<ExpenseDTO> expenses = expenseEntities.stream()
                .map(this::toExpenseDTO)
                .sorted(Comparator.comparing(
                        ExpenseDTO::getDate,
                        Comparator.nullsLast(Comparator.reverseOrder())))
                .toList();

        BigDecimal totalIncome = incomeEntities.stream()
                .map(IncomeEntity::getAmount)
                .filter(amount -> amount != null)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalExpense = expenseEntities.stream()
                .map(ExpenseEntity::getAmount)
                .filter(amount -> amount != null)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal netBalance = totalIncome.subtract(totalExpense);

        BigDecimal savingsRate = null;

        if (totalIncome.compareTo(BigDecimal.ZERO) > 0) {
            savingsRate = netBalance
                    .multiply(BigDecimal.valueOf(100))
                    .divide(totalIncome, 2, RoundingMode.HALF_UP);
        }

        List<CategoryBreakdownDTO> categoryBreakdown =
                calculateCategoryBreakdown(
                        incomeEntities, expenseEntities);

        return ReportSummaryDTO.builder()
                .startDate(startDate)
                .endDate(endDate)
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .netBalance(netBalance)
                .savingsRate(savingsRate)
                .incomeCount(incomes.size())
                .expenseCount(expenses.size())
                .incomes(incomes)
                .expenses(expenses)
                .categoryBreakdown(categoryBreakdown)
                .build();
    }

    private void validateDates(
            LocalDate startDate,
            LocalDate endDate) {

        if (startDate == null || endDate == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Start date and end date are required");
        }

        if (startDate.isAfter(endDate)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Start date cannot be after end date");
        }
    }

    private List<CategoryBreakdownDTO> calculateCategoryBreakdown(
            List<IncomeEntity> incomes,
            List<ExpenseEntity> expenses) {

        Map<String, CategoryBreakdownDTO> breakdown =
                new LinkedHashMap<>();

        for (IncomeEntity income : incomes) {

            String categoryName = income.getCategory() != null
                    ? income.getCategory().getName()
                    : "Uncategorized";

            addCategoryAmount(
                    breakdown,
                    categoryName,
                    "INCOME",
                    income.getAmount());
        }

        for (ExpenseEntity expense : expenses) {

            String categoryName = expense.getCategory() != null
                    ? expense.getCategory().getName()
                    : "Uncategorized";

            addCategoryAmount(
                    breakdown,
                    categoryName,
                    "EXPENSE",
                    expense.getAmount());
        }

        return new ArrayList<>(breakdown.values());
    }

    private void addCategoryAmount(
            Map<String, CategoryBreakdownDTO> breakdown,
            String categoryName,
            String type,
            BigDecimal amount) {

        String key = type + "|" + categoryName;

        CategoryBreakdownDTO category = breakdown.get(key);

        if (category == null) {

            category = CategoryBreakdownDTO.builder()
                    .categoryName(categoryName)
                    .type(type)
                    .transactionCount(0)
                    .totalAmount(BigDecimal.ZERO)
                    .build();

            breakdown.put(key, category);
        }

        category.setTransactionCount(
                category.getTransactionCount() + 1);

        category.setTotalAmount(
                category.getTotalAmount().add(
                        amount != null ? amount : BigDecimal.ZERO));
    }

    private IncomeDTO toIncomeDTO(IncomeEntity entity) {

        return IncomeDTO.builder()
                .id(entity.getId())
                .name(entity.getName())
                .icon(entity.getIcon())
                .categoryId(entity.getCategory() != null
                        ? entity.getCategory().getId() : null)
                .categoryName(entity.getCategory() != null
                        ? entity.getCategory().getName() : "N/A")
                .amount(entity.getAmount())
                .date(entity.getDate())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }

    private ExpenseDTO toExpenseDTO(ExpenseEntity entity) {

        return ExpenseDTO.builder()
                .id(entity.getId())
                .name(entity.getName())
                .icon(entity.getIcon())
                .categoryId(entity.getCategory() != null
                        ? entity.getCategory().getId() : null)
                .categoryName(entity.getCategory() != null
                        ? entity.getCategory().getName() : "N/A")
                .amount(entity.getAmount())
                .date(entity.getDate())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }
}
