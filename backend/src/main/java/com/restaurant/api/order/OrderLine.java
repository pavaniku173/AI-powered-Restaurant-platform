package com.restaurant.api.order;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.List;

public record OrderLine(
    @NotBlank String menuItemId,
    @NotBlank String name,
    @Min(1) int quantity,
    @NotNull BigDecimal price,
    List<String> toppings,
    String preferences
) {
}
