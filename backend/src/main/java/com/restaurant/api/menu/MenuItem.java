package com.restaurant.api.menu;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("menu_items")
public record MenuItem(
    @Id String id,
    @NotBlank String name,
    @NotBlank String description,
    @NotNull @DecimalMin("0.01") BigDecimal price,
    @NotBlank String category,
    boolean available
) {
}

