import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async goToCart() {
    await this.page.click('#shoppingCartLink');
  }

  async clickCheckout() {
    await this.page.click('#checkOutButton');
  }
}
