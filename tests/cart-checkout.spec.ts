import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Add to cart and checkout with login', async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  const product = new ProductPage(page);
  const checkout = new CheckoutPage(page);

  const username = 'testuser';
  const password = 'Test@1234';

  await home.gotoHome();
  await home.openUserMenu();
  await login.login(username, password);
  await expect(await home.isLoggedIn()).toBeTruthy();

  await product.selectFirstProduct();
  await product.addToCart();
  await product.openCart();
  await checkout.proceedToCheckout();
  await checkout.payNow();
  await checkout.verifyOrderPlaced();
});
