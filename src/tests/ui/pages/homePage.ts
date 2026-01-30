import { Locator, Page } from '@playwright/test';
import BasePage from './basePage';

export class HomePage extends BasePage {
  readonly header: Locator;
  readonly getStartedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = page.locator('header');
    this.getStartedButton = page.locator('a:has-text("Get started")');
  }

  async clickGetStarted() {
    await this.getStartedButton.click();
  }

  async headerText() {
    return this.header.innerText();
  }
}

export default HomePage;
