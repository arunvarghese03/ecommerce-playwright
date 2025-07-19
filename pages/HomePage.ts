import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async gotoHome() {
    await this.page.goto('https://www.advantageonlineshopping.com/');
  }

  async openUserMenu() {
    await this.page.locator('#menuUser').click();
  }

  async logout() {
    await this.page.locator('text=Sign out').click();
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.page.locator('#menuUserLink > span').isVisible();
  }
}
