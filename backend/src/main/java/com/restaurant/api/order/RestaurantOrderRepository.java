package com.restaurant.api.order;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface RestaurantOrderRepository extends MongoRepository<RestaurantOrder, String> {
}

