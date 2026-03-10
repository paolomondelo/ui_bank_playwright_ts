import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page object for the XYZ Bank login screen (customer dropdown and Login button). */
export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page, '#/login');
  }

  private get customerLoginBtn() {
    return this.page.getByRole('button', { name: 'Customer Login' });
  }

  /** Customer dropdown (accessible role for <select>). */
  private get customerSelect() {
    return this.page.getByRole('combobox');
  }

  /** Form submit button. exact: true avoids matching "Customer Login" or "Bank Manager Login". */
  private get loginBtn() {
    return this.page.getByRole('button', { name: 'Login', exact: true });
  }

  /** Click "Customer Login" to show the customer dropdown and Login button. */
  async clickCustomerLogin(): Promise<void> {
    await this.customerLoginBtn.click();
  }

  /** Select a customer by visible label (e.g. "Harry Potter"). */
  async selectCustomer(customerName: string): Promise<void> {
    await this.customerSelect.selectOption({ label: customerName });
  }

  /** Click the Login button after selecting a customer. */
  async clickLogin(): Promise<void> {
    await this.loginBtn.click();
  }

  /** Full flow: Customer Login → select customer → Login. */
  async loginAsCustomer(customerName: string): Promise<void> {
    await this.clickCustomerLogin();
    await this.selectCustomer(customerName);
    await this.clickLogin();
  }
}
