import { Page } from '@playwright/test';

/**
 * Base class for all page objects.
 * Holds the Playwright page instance and the URL path for this page.
 */
export class BasePage {
  constructor(protected page: Page, protected path: string = '') {}

  /** Navigate to this page (uses baseURL from playwright.config + path). */
  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }
}
