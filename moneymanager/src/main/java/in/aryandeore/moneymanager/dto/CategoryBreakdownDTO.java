package in.aryandeore.moneymanager.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CategoryBreakdownDTO {

    private String categoryName;

    // INCOME or EXPENSE
    private String type;

    private long transactionCount;

    private BigDecimal totalAmount;
}
