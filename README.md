# Playwright + TypeScript UI Test Framework (Page Object Model)

A simple, easy-to-understand UI test automation framework using **Playwright**, **TypeScript**, and the **Page Object Model (POM)**.

**Application under test:** [XYZ Bank](https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login) (GlobalSQA AngularJS Banking Project).

## Structure

```
├── pages/                  # Page Object classes
│   ├── BasePage.ts         # Base class with common actions (goto, getTitle)
│   ├── LoginPage.ts        # XYZ Bank login: Customer / Manager login
│   └── CustomerAccountPage.ts  # Customer account: Deposit, Withdrawl, Logout
├── tests/
│   └── bank.spec.ts        # Login and customer account tests
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Page Object Model (POM)

- **Pages** = One class per screen (or major section). Each page holds:
  - **Selectors** (locators) – private getters so tests never see selectors.
  - **Actions** – methods that perform steps (e.g. `addTodo`, `toggleTodoAt`).
- **Tests** = Use only page objects. Tests call methods like `todoPage.addTodo('Buy milk')` and make assertions.
- **Benefits**: If the UI changes, you update selectors in one place (the page object); tests stay the same and stay readable.

## Application under test

Tests run against **XYZ Bank** at [https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login](https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login). You can log in as a customer (e.g. Harry Potter, Hermione Granger) or as Bank Manager. No sign-up required.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Install Playwright browsers (first time only). **Tests will fail with "Executable doesn't exist" until you do this:**

   ```bash
   npx playwright install
   ```

   To install only Chromium (Chrome): `npx playwright install chromium`

## Run tests

```bash
# Run all tests (Chromium + Firefox by default)
npm test

# Run only on Chrome (Chromium)
npm run test:chrome

# Run with browser visible
npm run test:headed

# Run with Playwright UI
npm run test:ui

# Open last HTML report
npm run report
```

To run only Chrome from the command line: `npx playwright test --project=chromium`

## Example: adding a new page

1. Create `pages/MyPage.ts` extending `BasePage`.
2. Define selectors as private getters and actions as public methods.
3. In tests, instantiate `MyPage` with `page` and call its methods.

```ts
// pages/MyPage.ts
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  constructor(page: Page) {
    super(page, '/my-path');
  }

  private get submitButton() {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }
}
```

## Tests use XYZ Bank (GlobalSQA)

Tests run against the public XYZ Bank demo. Customer names (e.g. Harry Potter) are pre-seeded; no sign-up or backend required.
