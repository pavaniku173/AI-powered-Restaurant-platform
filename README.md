# Restaurant Application

Scratch full-stack restaurant application built with:

- Java 17 + Spring Boot
- Angular
- MongoDB

## Project Structure

```text
restaurant-app/
  backend/       Spring Boot REST API
  frontend/      Angular web application
  docker-compose.yml
```

## Run MongoDB

```bash
docker compose up -d mongo
```

MongoDB will be available at `mongodb://localhost:27017/restaurant_app`.

## Run Backend

```bash
cd backend
mvn spring-boot:run
```

API base URL: `http://localhost:8080/api`

Lupeo's Party Mexican catering seed data is inserted automatically when the backend starts if the current local data is still an earlier scratch seed.

## Run Frontend

```bash
cd frontend
npm install
npm start
```

Angular app URL: `http://localhost:4200`

## API Endpoints

- `GET /api/menu-items`
- `POST /api/menu-items`
- `PUT /api/menu-items/{id}`
- `DELETE /api/menu-items/{id}`
- `GET /api/orders`
- `POST /api/orders`
- `PATCH /api/orders/{id}/status?status=CONFIRMED`

## Current App Experience

The frontend is now a Mexican catering ordering experience for Lupeo's Party:

- Mexican flag-inspired header with `Party All Season` gold glitter animated text.
- Scrolling announcement below the header: `We are accepting all orders`.
- Expanded Mexican menu grid and footer.
- Menu prices start at $12 and customized item totals are capped at $50.
- Select Options modal with food photo, title, favorite toppings, custom note field, live price breakdown, and Add to Cart.
- Shopping Cart summary page with subtotal, tax, total, and Checkout button.
- Minimalist two-column checkout with payment info and order summary.
- Confirmation screen with an option to start another order.

## Qwen Handoff

For future sessions using Qwen or another coding model, start with:

```text
.kiro/steering/qwen-handoff.md
```

That file contains the current product state, UI flow, pricing behavior, backend contracts, frontend files, and verification commands.
