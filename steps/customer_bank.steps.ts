import { Page, expect, type TestInfo } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CustomerAccountPage } from '../pages/CustomerAccountPage';

/**
 * Step definitions for XYZ Bank tests.
 * Use these in your spec to keep tests readable and reusable.
 * When testInfo is passed, a screenshot is attached to the report after each step (pass or fail).
 */

/** Attach a screenshot to the test report for the current step. Skips if page/context/browser is closed (e.g. after timeout). */
export async function attachStepScreenshot(
  page: Page,
  testInfo: TestInfo,
  stepLabel: string
): Promise<void> {
  try {
    const buffer = await page.screenshot();
    await testInfo.attach(stepLabel, { body: buffer, contentType: 'image/png' });
  } catch {
    // Page/context/browser may be closed (e.g. test timeout); skip attachment to avoid masking the real failure
  }
}

// --- Given steps (setup) ---

/** Open the login page. */
export async function givenUserOpensLoginPage(page: Page, testInfo?: TestInfo): Promise<void> {
  try {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
  } finally {
    if (testInfo) await attachStepScreenshot(page, testInfo, 'Given: open login page');
  }
}

// --- When steps (actions) ---

/** Log in as a customer (Customer Login → select name → Login). */
export async function whenUserLogsInAsCustomer(
  page: Page,
  customerName: string,
  testInfo?: TestInfo
): Promise<void> {
  try {
    const loginPage = new LoginPage(page);
    await loginPage.loginAsCustomer(customerName);
  } finally {
    if (testInfo) await attachStepScreenshot(page, testInfo, `When: login as ${customerName}`);
  }
}

/** Click Logout on the account page. */
export async function whenUserLogsOut(page: Page, testInfo?: TestInfo): Promise<void> {
  try {
    const accountPage = new CustomerAccountPage(page);
    await accountPage.clickLogout();
  } finally {
    if (testInfo) await attachStepScreenshot(page, testInfo, 'When: logout');
  }
}

// --- Then steps (assertions) ---

/** Assert the account page shows the welcome message for the customer. */
export async function thenAccountPageShowsWelcome(
  page: Page,
  customerName: string,
  testInfo?: TestInfo
): Promise<void> {
  try {
    const accountPage = new CustomerAccountPage(page);
    await expect(accountPage.welcomeText).toContainText(customerName);
  } finally {
    if (testInfo) await attachStepScreenshot(page, testInfo, `Then: welcome shows ${customerName}`);
  }
}

/** Assert all account action buttons (Transactions, Deposit, Withdrawl, Logout) are visible. */
export async function thenAccountActionsAreVisible(page: Page, testInfo?: TestInfo): Promise<void> {
  try {
    const accountPage = new CustomerAccountPage(page);
    await expect(accountPage.transactionsBtn).toBeVisible();
    await expect(accountPage.depositBtn).toBeVisible();
    await expect(accountPage.withdrawlBtn).toBeVisible();
    await expect(accountPage.logoutBtn).toBeVisible();
  } finally {
    if (testInfo) await attachStepScreenshot(page, testInfo, 'Then: account actions visible');
  }
}

/** Assert the login page is visible (e.g. after logout). */
export async function thenLoginPageIsVisible(page: Page, testInfo?: TestInfo): Promise<void> {
  try {
    await expect(page.locator('div[class="form-group"] label')).toContainText(
      'Your Name'
    );
  } finally {
    if (testInfo) await attachStepScreenshot(page, testInfo, 'Then: login page visible');
  }
}

/** Assert the user has deposited the amount. */
export async function thenUserDeposits(page: Page, amount: number, testInfo?: TestInfo): Promise<void> {
  try {
    const accountPage = new CustomerAccountPage(page);
    await accountPage.deposit(amount);
    await page.locator('form')
    .getByRole('button', {name: 'Deposit', exact: true})
    .click();
  } finally {
    if (testInfo) await attachStepScreenshot(page, testInfo, `Then: deposit ${amount}`);
  }
}

