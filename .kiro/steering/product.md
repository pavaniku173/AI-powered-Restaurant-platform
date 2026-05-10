# Product Context

## Vision

Build a professional Mexican ordering application for Lupeo's Party that supports high-conversion online ordering workflows: browsing a visually appealing menu, customizing toppings and notes, reviewing cart totals, checking out, and eventually managing operations from a web console.

This repository is currently a scratch starter application. Keep changes compatible with a later production-grade build rather than treating it as a disposable demo.

## Current Scope

The current application supports:

- Mexican flag-inspired header with `Party All Season` gold glitter animated brand text.
- Scrolling announcement below the header: `We are accepting all orders`.
- Viewing an expanded Mexican menu grid.
- Customizing items with favorite toppings and a custom note.
- Updating item price based on selected toppings and custom preparation.
- Adding customized items to a shopping cart.
- Showing subtotal, tax, and total before checkout.
- Capturing customer, payment, and catering date details.
- Placing a catering order.
- Viewing recent orders.
- Storing menu and order data in MongoDB.

## Near-Term Product Direction

Prioritize these features next:

- Menu management: create, edit, disable, and categorize menu items.
- Order workflow: status transitions from `NEW` through fulfillment.
- Admin/operator view for kitchen or counter staff.
- High-conversion catering checkout with delivery/pickup logistics.
- Real food photography or generated bitmap assets for signature dishes.
- Basic validation, user feedback, and error states.

## Future Capabilities

Potential future modules:

- Authentication and role-based access for admin, staff, and customers.
- Table reservations and dine-in table management.
- Payment integration.
- Inventory tracking.
- Restaurant profile, hours, taxes, fees, and service settings.
- Reporting for sales, popular items, and order volume.

## User Experience Principles

- Preserve the current Lupeo's Party header treatment unless explicitly asked to redesign it.
- Keep the scrolling order announcement visible directly under the header.
- Keep operational screens dense, clear, and fast to scan.
- Prefer direct actions over marketing-style pages.
- Use predictable restaurant vocabulary: menu, item, cart, order, status, customer.
- Make empty, loading, and failure states explicit.
- Never require the frontend to calculate trusted totals for persisted orders; the backend owns final totals.
