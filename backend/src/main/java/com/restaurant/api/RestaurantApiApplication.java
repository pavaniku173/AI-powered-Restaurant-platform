package com.restaurant.api;

import com.restaurant.api.menu.MenuItem;
import com.restaurant.api.menu.MenuItemRepository;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class RestaurantApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(RestaurantApiApplication.class, args);
    }

    @Bean
    CommandLineRunner seedMenu(MenuItemRepository repository) {
        return args -> {
            if (repository.findAll().stream().anyMatch(item -> "Cochinita Pibil Plate".equals(item.name()))) {
                return;
            }

            repository.deleteAll();
            repository.saveAll(List.of(
                new MenuItem(null, "Lupeo Fiesta Taco Bar", "Three tacos with carne asada, pollo asado, tortillas, rice, beans, and salsas", new BigDecimal("24.00"), "Mexican Favorites", true),
                new MenuItem(null, "Al Pastor Tacos", "Adobo pork with pineapple, warm tortillas, onions, cilantro, and roasted salsa roja", new BigDecimal("18.00"), "Mexican Favorites", true),
                new MenuItem(null, "Birria Quesatacos", "Crispy cheese tacos with slow-braised beef, consome, onions, cilantro, and limes", new BigDecimal("26.00"), "Mexican Favorites", true),
                new MenuItem(null, "Enchiladas Verdes", "Chicken enchiladas with tomatillo salsa, crema, cotija, rice, and beans", new BigDecimal("22.00"), "Plates", true),
                new MenuItem(null, "Fajita Grande Plate", "Sizzling steak and chicken fajitas with peppers, onions, tortillas, and toppings", new BigDecimal("32.00"), "Plates", true),
                new MenuItem(null, "Vegetarian Mercado Bowl", "Roasted vegetables, poblano rice, black beans, corn, guacamole, and salsa verde", new BigDecimal("17.00"), "Bowls", true),
                new MenuItem(null, "Nacho Celebration Tray", "Layered tortilla chips, queso, beans, pico, jalapenos, crema, and choice of protein", new BigDecimal("21.00"), "Shareables", true),
                new MenuItem(null, "Churro Dessert Party", "Cinnamon churros with chocolate, cajeta, berries, and whipped cream", new BigDecimal("12.00"), "Desserts", true),
                new MenuItem(null, "Cochinita Pibil Plate", "Yucatan-style citrus pork with pickled onion, rice, beans, and handmade tortillas", new BigDecimal("29.00"), "Plates", true),
                new MenuItem(null, "Shrimp Baja Tacos", "Crispy shrimp, cabbage slaw, chipotle crema, pico de gallo, and lime", new BigDecimal("25.00"), "Seafood", true),
                new MenuItem(null, "Mole Poblano Chicken", "Tender chicken with rich mole poblano, sesame, rice, and warm tortillas", new BigDecimal("30.00"), "Plates", true),
                new MenuItem(null, "Carne Asada Premium", "Grilled steak with charred scallions, guacamole, beans, rice, and salsa trio", new BigDecimal("42.00"), "Premium", true),
                new MenuItem(null, "Elote Street Corn Bowl", "Roasted corn, chile-lime crema, cotija, tajin, cilantro, and lime", new BigDecimal("14.00"), "Shareables", true),
                new MenuItem(null, "Tamale Duo", "Two handmade tamales with salsa roja, crema, cotija, and rice", new BigDecimal("16.00"), "Mexican Favorites", true),
                new MenuItem(null, "Quesadilla Oaxaca", "Oaxaca cheese, roasted poblano, mushrooms, salsa verde, and crema", new BigDecimal("15.00"), "Vegetarian", true),
                new MenuItem(null, "Agua Fresca Set", "Two fresh aguas frescas with lime, fruit garnish, and optional tajin rim", new BigDecimal("12.00"), "Drinks", true)
            ));
        };
    }
}
