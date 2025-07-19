import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';
import { testUsers } from '../utils/testData';

test('User registration, login, logout and invalid login', async ({ page }) => {
  const home = new HomePage(page);
  const register = new RegisterPage(page);
  const login = new LoginPage(page);

  const { username, email, password } = testUsers.newUser;

  await home.gotoHome();
  await home.openUserMenu();
  await register.navigateToRegister();
  await register.fillForm(username, email, password);

  await home.openUserMenu();
  await home.logout();

  // Login with valid credentials
  await home.openUserMenu();
  await login.login(username, password);

  // Logout again
  await home.openUserMenu();
  await home.logout();

  // Invalid login
  const { username: invalidUser, password: invalidPass } = testUsers.invalidUser;
  await home.openUserMenu();
  await login.login(invalidUser, invalidPass);
  await login.assertInvalidLogin();
});
