import { test, expect } from '../../../../fixtures/fixtures.ts';
import { LoginPage } from '../../../../pages/saucedemo/authentication/LoginPage';
import { ProductsCatalogPage } from '../../../../pages/saucedemo/products-catalog/ProductsCatalogPage';
import { getFirstRow } from '../../../../utils/saucedemo/excelReader';

const testData = getFirstRow('test-data/saucedemo/xlsx/standarduser-credentials.xlsx', 'Sheet1');

test('Add to cart scenario', async ({ page }) => {
  // Login
  const loginPage = new LoginPage(page);
  await loginPage.login(testData.username,testData.password);

  // Add 1 product to cart
  const productsCatalog = new ProductsCatalogPage(page);
  const productRow = getFirstRow('test-data/saucedemo/xlsx/products.xlsx', 'Sheet1');
  const productName = productRow.product //?? Object.values(productRow)[0];
  await productsCatalog.addToCartByProduct(String(productName));
  const count = (await productsCatalog.getCartCount())?.trim() ?? '0';
  expect(Number(count)).toBe(1);
});