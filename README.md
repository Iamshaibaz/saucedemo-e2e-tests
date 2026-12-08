# Playwright Test Automation – SauceDemo & Restful Booker

An automation framework built with **Playwright + TypeScript**. It covers:

- **UI (browser) testing** on [SauceDemo](https://www.saucedemo.com): login, inventory and cart flows
- **API testing** on [Restful Booker](https://restful-booker.herokuapp.com): booking operations

The framework uses the **Page Object Model**, **custom fixtures**, a **shared authentication setup** and separate **Playwright projects** for UI and API tests.

---

## 📐 Architecture

```mermaid
flowchart TD
    Runner((Playwright runner)) -. runs tests .-> Config[Playwright config]

    subgraph Support[Test support]
        Config
        APIFix[API fixtures<br/>apiFixtures.ts]
        TestFix[Test fixtures<br/>fixtures.ts]
        Types[Booking types<br/>booking.ts]
        InvPage[Inventory page object<br/>InventoryPage.ts]
        LoginPage[Login page object<br/>LoginPage.ts]
        Parser[JSON parser<br/>parseJson.ts]
    end

    subgraph Browser[Browser testing]
        Auth[Auth setup<br/>auth.setup.ts]
        Login[Login tests<br/>login.spec.ts]
        Inv[Inventory tests<br/>inventory.spec.ts]
        Cart[Cart tests<br/>cart.fixed.spec.ts]
        Auth -. setup dependency .-> Login
    end

    subgraph API[API testing]
        Booking[Booking tests<br/>booking.spec.ts]
    end

    Config -- selects setup --> Auth
    Config -- matches API tests --> Booking
    Config -- sets base URL --> SD((Sauce Demo))
    Config -- sets API URL --> RB((Restful Booker))
```

---

## 📁 Project Structure

```
├── pages/
│   ├── LoginPage.ts          # Login page object
│   └── InventoryPage.ts      # Inventory page object
├── fixtures/
│   ├── fixtures.ts           # UI test fixtures (page objects)
│   └── apiFixtures.ts        # API fixtures (request context, auth token)
├── types/
│   └── booking.ts            # TypeScript types for booking payloads
├── utils/
│   └── parseJson.ts          # JSON parsing helper
├── tests/
│   ├── auth.setup.ts         # Logs in once and saves the storage state
│   ├── login.spec.ts         # Login tests
│   ├── inventory.spec.ts     # Inventory / product tests
│   ├── cart.fixed.spec.ts    # Cart tests
│   └── api/
│       └── booking.spec.ts   # Restful Booker API tests
├── playwright.config.ts      # Projects, base URLs, reporters
├── package.json
└── README.md
```

---

## ⚙️ Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (installed with Node.js)
- Git
- VS Code with the **Playwright Test for VS Code** extension (optional)

Check your installation:

```bash
node -v
npm -v
git --version
```

---

## 🚀 Playwright Setup Commands

Commands used to create the project from scratch:

```bash
# Create a new Playwright project (choose TypeScript when prompted)
npm init playwright@latest

# Install the Playwright browsers
npx playwright install

# Install the browsers together with their OS dependencies (Linux/CI)
npx playwright install --with-deps

# Check the installed version
npx playwright --version
```

---

## 🛠️ Configure & Run This Project

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install dependencies

```bash
npm install
npx playwright install
```

### 3. Review the configuration

`playwright.config.ts` defines:

| Setting | Value |
|---------|-------|
| UI base URL | `https://www.saucedemo.com` |
| API base URL | `https://restful-booker.herokuapp.com` |
| Setup project | Runs `auth.setup.ts` before the browser tests |
| API project | Matches the API specs (`booking.spec.ts`) |

### 4. Test credentials (SauceDemo)

| Username | Password |
|----------|----------|
| `standard_user` | `secret_sauce` |
| `locked_out_user` | `secret_sauce` |

---

## ▶️ Commands to Run Tests

```bash
# Run all tests
npx playwright test

# Run a single test file
npx playwright test tests/login.spec.ts

# Run one project only (use the names from playwright.config.ts)
npx playwright test --project=chromium
npx playwright test --project=api

# Run tests whose title matches a string
npx playwright test -g "login"

# Run with the browser visible
npx playwright test --headed

# Open the interactive UI mode
npx playwright test --ui

# Debug with the Playwright Inspector
npx playwright test --debug

# Open the HTML report from the last run
npx playwright show-report

# Record actions and generate code
npx playwright codegen https://www.saucedemo.com
```

---

## 🧪 E2E Scenario Implemented

**Scenario: log in and complete a successful purchase (SauceDemo)**

1. Log in with `standard_user` / `secret_sauce`
2. Check that the Products page is displayed
3. Add **Sauce Labs Backpack** to the cart and check that the cart badge shows `1`
4. Open the cart and check that the correct product is listed
5. Check out with First Name `John`, Last Name `Tester`, Postal Code `500001`
6. Check the order summary and total
7. Click Finish and check the message **"Thank you for your order!"**

**Key assertions used:**

```ts
await expect(page).toHaveURL(/inventory.html/);
await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
```

---

## 📊 Reports

After a run, Playwright creates an HTML report in `playwright-report/`. Open it with:

```bash
npx playwright show-report
```

---

## 👤 Author

**<Shaibaz Mohammed>**
Playwright Automation


