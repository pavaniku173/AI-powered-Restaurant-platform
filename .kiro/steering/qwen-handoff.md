# Qwen Handoff Context

Use this file as the fast-start context when continuing the project with Qwen or another coding model.

## Current Product

The app is a full-stack Mexican ordering web application for `Lupeo's Party`.

Current visual direction:

- Header uses a Mexican flag-inspired horizontal band: green, light center, red.
- Left-side brand block says `Party All Season`.
- Brand text has a gold glitter-style CSS animation.
- Subtext under brand: `Lupeo's Mexican Catering`.
- A scrolling announcement strip appears below the header with: `We are accepting all orders`.
- Main page has a promotional banner, expanded Mexican menu grid, footer, customization modal, shopping cart, checkout, and confirmation screen.

## Current Flow

1. Menu page:
   - Shows expanded Mexican menu items from the backend.
   - Each card includes a food photo, badge, title, description, price, and `Select Options`.
2. Customization modal:
   - Opens when `Select Options` is clicked.
   - Shows high-resolution food image, title, description, favorite toppings, custom note field, live price breakdown, and Add to Cart.
   - Favorite toppings:
     - sour cream: +$1.00
     - guacamole: +$3.00
     - jalapenos/jalapenos spelling in UI should display as `jalapeños`: +$1.50
     - onions: +$0.75
     - cheese: +$2.00
   - Custom note placeholder:
     `Add a note or customize this item, for example: extra spicy, no onions, sauce on the side...`
   - Adding a custom note adds a $2 preparation fee.
   - Customized item total is capped at $50.
3. Shopping cart:
   - Shows customized items, toppings, notes, quantity controls, subtotal, tax, and total.
4. Checkout:
   - Two-column layout.
   - Left: contact/payment fields.
   - Right: order summary.
5. Confirmation:
   - Shows created order status and lets the user start another order.

## Backend State

Backend stack:

- Java 17
- Spring Boot 3.3.x
- Spring Data MongoDB
- Maven

Key backend files:

- `backend/src/main/java/com/restaurant/api/RestaurantApiApplication.java`
- `backend/src/main/java/com/restaurant/api/menu/MenuItem.java`
- `backend/src/main/java/com/restaurant/api/menu/MenuItemController.java`
- `backend/src/main/java/com/restaurant/api/order/OrderLine.java`
- `backend/src/main/java/com/restaurant/api/order/RestaurantOrder.java`
- `backend/src/main/java/com/restaurant/api/order/RestaurantOrderController.java`

Important backend behavior:

- Menu seed data is in `RestaurantApiApplication`.
- Current seed includes 16 Mexican menu items with base prices between $12 and $42.
- Backend calculates order total from submitted line prices and quantities.
- Order lines include:
  - `menuItemId`
  - `name`
  - `quantity`
  - `price`
  - `toppings`
  - `preferences`

Current APIs:

- `GET /api/menu-items`
- `POST /api/menu-items`
- `PUT /api/menu-items/{id}`
- `DELETE /api/menu-items/{id}`
- `GET /api/orders`
- `POST /api/orders`
- `PATCH /api/orders/{id}/status?status=CONFIRMED`

## Frontend State

Frontend stack:

- Angular 18
- Standalone root component
- Strict TypeScript
- Local Angular CLI through npm scripts

Key frontend files:

- `frontend/src/app/app.component.ts`
- `frontend/src/app/app.component.html`
- `frontend/src/app/app.component.css`
- `frontend/src/app/models.ts`
- `frontend/src/app/restaurant-api.service.ts`

Important frontend behavior:

- `AppComponent` owns the current single-page flow.
- `AppView` is `menu | cart | checkout | confirmation`.
- `selectedItem` controls the customization modal.
- `selectedToppings` controls toppings.
- `customizationNote` is an Angular signal.
- `customizedUnitPrice` is computed from base price + toppings + custom note fee, capped at $50.
- `menuCards` renders every backend menu item, not just 8.
- Food photos are currently remote Unsplash image URLs in `photoFor`.

## Pricing Rules

- Base price comes from backend menu item.
- Toppings are priced in the frontend.
- Custom note adds $2.
- UI caps customized item price at $50.
- Cart subtotal uses customized item prices.
- Tax is `8.25%`.
- Backend persists the line item price submitted from the frontend and calculates the order total from line prices.

Future hardening should move trusted customization pricing to the backend before production.

## Local Run Commands

MongoDB with Docker:

```bash
docker compose up -d mongo
```

MongoDB local fallback:

```bash
mongod --dbpath data/mongo --bind_ip 127.0.0.1 --port 27017 --nounixsocket
```

Backend:

```bash
cd backend
mvn spring-boot:run
```

Frontend:

```bash
cd frontend
npm start
```

URLs:

- Frontend: `http://localhost:4200`
- Backend API: `http://localhost:8080/api`
- MongoDB: `mongodb://localhost:27017/restaurant_app`

## Verification

Backend:

```bash
cd backend
mvn -q -DskipTests package
```

Frontend:

```bash
cd frontend
npm run build
```

Quick smoke tests:

```bash
curl -s http://localhost:8080/api/menu-items
```

```bash
curl -s http://localhost:8080/api/orders
```

## Important Notes For Qwen

- Read `AGENTS.md` first, then this file, then `.kiro/steering/product.md`, `.kiro/steering/tech.md`, and `.kiro/steering/structure.md`.
- Do not edit generated folders:
  - `backend/target`
  - `frontend/node_modules`
  - `frontend/dist`
  - `data/mongo`
- Keep changes focused.
- Use existing Angular/Spring patterns before adding new abstractions.
- Run frontend build after UI/template changes.
- Run backend build after Java/API/model changes.
- If changing pricing rules, update this file, README, and relevant rules.

