import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page object for the customer account screen (welcome message, Transactions, Deposit, Withdrawl, Logout). */
export class CustomerAccountPage extends BasePage {
  constructor(page: Page) {
    super(page, '#/account');
  }
 //LOCATORS
  /** Locator for the "Welcome ... !!" message (used internally and exposed as welcomeText). */
  private get welcomeEl() {
    return this.page.getByText(/Welcome .+ !!/);
  }

  /** Locator for the welcome message. Use in tests with expect(...).toContainText('name'). */
  get welcomeText() {
    return this.welcomeEl;
  }

  /** Transactions tab/button. */
  get transactionsBtn() {
    return this.page.getByRole('button', { name: 'Transactions' });
  }

  /** Deposit tab/button. */
  get depositBtn() {
    return this.page.getByRole('button', { name: 'Deposit' });
  }

  /** Withdrawl tab/button (app uses this spelling). */
  get withdrawlBtn() {
    return this.page.getByRole('button', { name: 'Withdrawl' });
  }

  /** Logout button. */
  get logoutBtn() {
    return this.page.getByRole('button', { name: 'Logout' });
  }

  /** Amount input in Deposit/Withdraw form (role "spinbutton" for type="number"). */
  private get amountInput() {
    return this.page.getByRole('spinbutton');
  }

  /** Return the welcome message as text (e.g. "Welcome Harry Potter !!"). */
  async getWelcomeText(): Promise<string> {
    return (await this.welcomeEl.textContent()) ?? '';
  }

  /** Parse and return the current balance as a number from the "Balance : 0" text. */
  async getBalance(): Promise<number> {
    const text = await this.page.getByText(/Balance\s*:\s*\d+/).textContent();
    const match = text?.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  /** Open Deposit tab, enter amount, and submit. */
  async deposit(amount: number): Promise<void> {
    await this.depositBtn.click();
    await this.amountInput.fill(String(amount));
  //  await this.page.getByRole('button', { name: 'Deposit', exact: true }).click
  
  }

  /** Open Withdrawl tab, enter amount, and submit. exact: true matches "Withdraw" on the submit button. */
  async withdraw(amount: number): Promise<void> {
    await this.withdrawlBtn.click();
    await this.amountInput.fill(String(amount));
    await this.page.getByRole('button', { name: 'Withdraw', exact: true }).click();
  }

  /** Click the Transactions button to open the transactions list. */
  async clickTransactions(): Promise<void> {
    await this.transactionsBtn.click();
  }

  /** Click Logout to return to the login screen. */
  async clickLogout(): Promise<void> {
    await this.logoutBtn.click();
  }

  /** True if the welcome message is visible (we are on the account page). */
  async isDisplayed(): Promise<boolean> {
    return this.welcomeEl.isVisible();
  }

}
