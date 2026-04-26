import { test, expect } from '@playwright/test';
import saucedemo_loginpage from '../../../elements/saucedemo/Authentication/saucedemo_loginpage.json';
//import homeSel from '../../../elements/saucedemo/ItemCatalogue/saucedemo_homepage.json';
import { getFirstRow } from '../../../utils/saucedemo/excelReader';
import { addToCartByProduct } from '../../../utils/saucedemo/itemActions';

const creds = getFirstRow('test-data/saucedemo/saucedemo_standarduser_credentials.xlsx', 'Sheet1');

test('Add to cart scenario', async ({ page }) => {
  // Login
  await page.goto('https://www.saucedemo.com/v1/');
  await page.fill(saucedemo_loginpage.usernameInput, creds.username);
  await page.fill(saucedemo_loginpage.passwordInput, creds.password);
  await page.click(saucedemo_loginpage.loginButton);

  // Ensure at least one product is visible
  await expect(page.locator(homeSel.itemContainer).first()).toBeVisible();

  // Add a product to cart
  const productRow = getFirstRow('test-data/saucedemo/saucedemo_products.xlsx', 'Sheet1');
  const productName = productRow.product ?? Object.values(productRow)[0];
  await addToCartByProduct(page, String(productName));

  // Verify cart badge shows 1
  await expect(page.locator(homeSel.shoppingCartBadge)).toHaveText('1');
});