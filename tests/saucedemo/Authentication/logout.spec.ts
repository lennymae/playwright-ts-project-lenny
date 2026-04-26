import { test, expect } from '@playwright/test';
import saucedemo_loginpage from '../../../elements/saucedemo/Authentication/saucedemo_loginpage.json';
import homeSel from '../../../elements/saucedemo/ItemCatalogue/saucedemo_homepage.json';
import { getFirstRow } from '../../../utils/saucedemo/excelReader';

const creds = getFirstRow('test-data/saucedemo/saucedemo_standarduser_credentials.xlsx', 'Sheet1');

test('Logout scenario', async ({ page }) => {
  // Login first
  await page.goto('https://www.saucedemo.com/v1/');
  await page.fill(saucedemo_loginpage.usernameInput, creds.username);
  await page.fill(saucedemo_loginpage.passwordInput, creds.password);
  await page.click(saucedemo_loginpage.loginButton);

  // Confirm logged in
  await expect(page.locator(saucedemo_loginpage.appLogo)).toBeVisible();

  // Open sidebar and click logout
  await page.click(homeSel.sidebarToggle);
  await page.click(homeSel.sidebarLogoutLink);

  // Verify we're back at the login page
  await expect(page.locator(saucedemo_loginpage.usernameInput)).toBeVisible();
});