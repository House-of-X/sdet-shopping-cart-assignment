# Testing Documentation

## 1. How to Run the Tests

**Prerequisites:** Node.js 20 or newer (`node -v`).

Install dependencies (if not already installed):

```bash
cd server && npm install
cd ../client && npm install
npx playwright install chromium
```

### Run All Tests (Single Command)

From the repository root:


This runs both suites sequentially via `run-tests.mjs`:
1. **Backend tests** (`server/`: Jest + Supertest)
2. **Frontend E2E tests** (`client/`: Playwright on Chromium)


### Run Suites Individually

- **Backend only (Jest):** `npm run test:server` (or `cd server && npm test`)
- **Frontend only (Playwright):** `npm run test:client` (or `cd client && npm test`)

---

## 2. What Was Tested & Why

No application behavior was modified.

- **Backend API Tests :**

  - Unit tests `calculateTotals` across empty, `< 10,000`, `= 10,000` boundary, and `> 10,000` totals.
  - Integration tests `GET /api/products`, `GET /api/cart`, `POST /api/cart/items` (201 status, stock invariance, line merging, 10% discount boundary, invalid quantities `0`/`-1`/`6`/`1.5`/`"2"`/`null`, max 5, stock limit, out-of-stock message, 404 product), and `DELETE /api/cart/items/:id` (valid removal, 404 on unknown id).
- **Frontend E2E Tests:**
  - Starts an isolated Express server (`DB_FILE=pw-test.sqlite`) and Vite frontend, clearing the cart via API before each test.
  - Verifies product catalog & disabled out-of-stock button, empty cart message, line total vs unit price display, duplicate row merging, ₹10,000 discount threshold, totals update after item removal, and UI error alerts.

---

## 3. Issues List

### Backend Issues

| # | Bug Summary | Steps to Reproduce | Expected Result | Actual Result | Requirement |
|---|---|---|---|---|---|
| 1 | `quantity: 0` is accepted | Send `POST /api/cart/items` with `{ "productId": 1, "quantity": 0 }` | Status `400` | Status `200`; inserts 0-qty row (`cart.ts` checks `quantity < 0`) | Rule 1 |
| 2 | Fractional quantity (`1.5`) is accepted | Send `POST /api/cart/items` with `{ "productId": 1, "quantity": 1.5 }` | Status `400` | Status `200`; missing `Number.isInteger` check (`cart.ts`) | Rule 1 |
| 3 | Non-existent `productId` crashes with `500` | Send `POST /api/cart/items` with `{ "productId": 999, "quantity": 1 }` | Status `404` | Status `500` (`TypeError` reading `product.stock`) | Rule 6 |
| 4 | Wrong out-of-stock error message | Send `POST /api/cart/items` with `{ "productId": 4, "quantity": 1 }` | `400 { "error": "Out of stock" }` | `400 { "error": "Product is unavailable" }` | Rule 5 |
| 5 | Duplicate cart line created for same product | Add `productId: 1` twice | 1 line with summed quantity | 2 separate lines (`cart.ts` always calls `.insert()`) | Rule 2 |
| 6 | Cumulative quantity can exceed stock | Add Kettle (`id: 3, stock: 2`) qty `2`, then qty `1` | `400 { "error": "Not enough stock" }` | `200` and 3 Kettles in cart (`cart.ts` checks `quantity > stock` instead of `newQuantity > stock`) | Rule 4 |
| 7 | 10% discount missing at exact `₹10,000` | Add 2 Blenders (`5000 x 2 = 10000`) | `discount: 1000`, `total: 9000` | `discount: 0`, `total: 10000` (`cart.ts` uses `>` instead of `>=`) | Rule 12 |
| 8 | `DELETE /api/cart/items/:id` returns `200` for missing id | Send `DELETE /api/cart/items/999` | Status `404` | Status `200` (`cart.ts` ignores deleted count `0`) | Rule 9 |

### Frontend Issues

| # | Bug Summary | Steps to Reproduce | Expected Result | Actual Result | Requirement |
|---|---|---|---|---|---|
| 9 | Cart displays unit price instead of `lineTotal` | Add 2 Choppers (`₹1,500` each) and check cart row | Line total `₹3,000` | Shows `₹1,500` (`client/src/App.tsx` renders `item.price`)  |
| 10 | Removing item leaves stale subtotal/discount/total | Add Chopper, then click **Remove** | Totals reset to `₹0` | Totals stay `₹1,500` until reload (`handleRemove` ignores updated cart returned by API) |  |

---

## 4. What I Would Test Next With More Time

- **Concurrency / race conditions:** Parallel `POST /api/cart/items` requests competing for limited stock (e.g., Kettle stock `2`).
- **Additional input edge cases:** Non-numeric `id` / `productId` params, malformed JSON payloads, and UI behavior when clearing the quantity input (`""` -> `Number("") === 0`).
- **Cross-browser & resilience:** Running Playwright on Firefox/WebKit and testing UI behavior on network / `500` failures.
