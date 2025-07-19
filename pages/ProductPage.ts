import { Page } from '@playwright/test';

export class ProductPage {
  constructor(private page: Page) {}

  async selectFirstProduct() {
    await this.page.click('img[alt="HP CHROMEBOOK 14 G1(ENERGY STAR)"]');
    await this.page.waitForSelector('#productProperties');
  }

  async addToCart() {
    await this.page.click('button[name="save_to_cart"]');
    await this.page.waitForTimeout(2000); // wait for cart update
  }

  async openCart() {
    await this.page.click('#menuCart');
  }
}
