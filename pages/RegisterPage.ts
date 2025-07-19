import { Page, expect } from '@playwright/test';

export class RegisterPage {
  constructor(private page: Page) {}

  async navigateToRegister() {
    await this.page.waitForTimeout(1000);
    await this.page.locator("a.create-new-account").click();
  }

  async fillForm(username: string, email: string, password: string) {
    await this.page.fill('[name="usernameRegisterPage"]', username);
    await this.page.fill('[name="emailRegisterPage"]', email);
    await this.page.fill('[name="passwordRegisterPage"]', password);
    await this.page.fill('[name="confirm_passwordRegisterPage"]', password);
    await this.page.fill('[name="first_nameRegisterPage"]', 'John');
    await this.page.fill('[name="last_nameRegisterPage"]', 'Doe');
    await this.page.fill('[name="phone_numberRegisterPage"]', '1234567890');
    await this.page.selectOption('[name="countryListboxRegisterPage"]', 'India');
    await this.page.fill('[name="cityRegisterPage"]', 'Mumbai');
    await this.page.fill('[name="addressRegisterPage"]', 'Test Street');
    await this.page.fill('[name="state_/_province_/_regionRegisterPage"]', 'Maharashtra');
    await this.page.fill('[name="postal_codeRegisterPage"]', '400001');
    await this.page.check('[name="i_agree"]');
    await this.page.click('#register_btnundefined');
  }
}
