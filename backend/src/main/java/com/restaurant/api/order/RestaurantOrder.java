package com.restaurant.api.order;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("orders")
public record RestaurantOrder(
    @Id String id,
    @NotBlank String customerName,
    @NotBlank String phone,
    @NotEmpty List<@Valid OrderLine> items,
    BigDecimal total,
    OrderStatus status,
    Instant createdAt
) {
}
