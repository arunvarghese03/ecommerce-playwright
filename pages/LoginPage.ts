import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async login(username: string, password: string) {
    await this.page.fill('[name="username"]', username);
    await this.page.fill('[name="password"]', password);
    await this.page.click('#sign_in_btnundefined');
  }

  async assertInvalidLogin() {
    await expect(this.page.locator('.invalid_login')).toBeVisible();
  }
}
