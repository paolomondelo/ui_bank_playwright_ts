import { test, expect } from '@playwright/test';
import {
  givenUserOpensLoginPage,
  whenUserLogsInAsCustomer,
  whenUserLogsOut,
  thenAccountPageShowsWelcome,
  thenAccountActionsAreVisible,
  thenLoginPageIsVisible,
  thenUserDeposits,
} from '../steps/customer_bank.steps';

/**
 * XYZ Bank tests using Page Object Model + Step Definitions.
 * - Page objects (pages/) hold locators and page-specific actions.
 * - Steps (steps/) combine actions and assertions in readable "Given/When/Then" style.
 *
 * Tags (in test titles): @smoke, @regression, @login, @logout, @deposit
 * Run by tag: npx playwright test --grep "@smoke"
 *             npx playwright test --grep "@logout"
 *             npx playwright test --project=smoke
 */

test.describe('XYZ Bank - Login & Customer Account', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await givenUserOpensLoginPage(page, testInfo);
  });

  test.afterEach(async ({ page }) => {
    const context = page.context();
    await context.clearCookies();
    try {
      await page.evaluate(() => {
        localStorage.clear();
        sessionStorage.clear();
      });
    } catch {
      // Page may be closed or different origin; ignore
    }
  });

  test('@regression @smoke @login customer can login and see account page with actions', async ({
    page,
  }, testInfo) => {
    await whenUserLogsInAsCustomer(page, 'Harry Potter', testInfo);
    await thenAccountPageShowsWelcome(page, 'Harry Potter', testInfo);
    await thenAccountActionsAreVisible(page, testInfo);
  });

  test('@regression @logout customer can login, see account page and logout', async ({ page }, testInfo) => {
    await whenUserLogsInAsCustomer(page, 'Harry Potter', testInfo);
    await thenAccountPageShowsWelcome(page, 'Harry Potter', testInfo);
    await whenUserLogsOut(page, testInfo);
    await thenLoginPageIsVisible(page, testInfo);
  });

  test('@regression @deposit @todo customer can login, deposit and validate if deposit is successful', async ({ page }, testInfo) => {
    const depositAmount = 356;
    await whenUserLogsInAsCustomer(page, 'Harry Potter', testInfo);
    await thenAccountPageShowsWelcome(page, 'Harry Potter', testInfo);
    await thenUserDeposits(page, depositAmount, testInfo);
    await expect(page.getByText('Deposit Successful')).toHaveText('Deposit Successful');
  
    //separate this part
    await page.getByRole('button', {name: 'Transactions'}).click();
    await expect(page.getByRole('button', {name: 'Reset'})).toBeVisible();
    const transactionsTable = page.locator('.marTop.tbStruct.border.box.ng-scope');
    await expect(transactionsTable).toContainText('Date-Time');

    await expect(transactionsTable).toContainText('Amount');
    await expect(transactionsTable).toContainText('Transaction Type');
   // await expect(transactionsTable).toContainText(String(depositAmount));
    

    await page.getByRole('button', {name: 'Logout'}).click();
    await expect(page.locator('#userSelect')).toContainText('---Your Name---');
    
  });
});   

