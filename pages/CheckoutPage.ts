import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async proceedToCheckout() {
    await this.page.click('#checkOutPopUp');
  }

  async payNow() {
    await this.page.click('#next_btn');
    await this.page.click('#pay_now_btn_ManualPayment');
  }

  async verifyOrderPlaced() {
    await this.page.waitForSelector('text=Thank you for buying with Advantage');
  }
}
