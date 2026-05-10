package com.restaurant.api.order;

import jakarta.validation.Valid;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/orders")
public class RestaurantOrderController {

    private final RestaurantOrderRepository repository;

    public RestaurantOrderController(RestaurantOrderRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<RestaurantOrder> all() {
        return repository.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public RestaurantOrder create(@Valid @RequestBody RestaurantOrder order) {
        BigDecimal total = order.items().stream()
            .map(item -> item.price().multiply(BigDecimal.valueOf(item.quantity())))
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        RestaurantOrder savedOrder = new RestaurantOrder(
            null,
            order.customerName(),
            order.phone(),
            order.items(),
            total,
            OrderStatus.NEW,
            Instant.now()
        );

        return repository.save(savedOrder);
    }

    @PatchMapping("/{id}/status")
    public RestaurantOrder updateStatus(@PathVariable String id, @RequestParam OrderStatus status) {
        RestaurantOrder order = repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found"));

        return repository.save(new RestaurantOrder(
            order.id(),
            order.customerName(),
            order.phone(),
            order.items(),
            order.total(),
            status,
            order.createdAt()
        ));
    }
}

