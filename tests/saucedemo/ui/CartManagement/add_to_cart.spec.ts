import { test, expect } from '../../../../fixtures/fixtures.ts';
import { getFirstRow } from '../../../../utils/saucedemo/excelReader';

const testData = getFirstRow('test-data/saucedemo/xlsx/standarduser-credentials.xlsx', 'Sheet1');

test('Add to cart scenario', async ({ page,loginPage,cartPage,productsCatalogPage }) => {
  // Login
  await loginPage.login(testData.username,testData.password);

  // Add 1 product to cart
  const productRow = getFirstRow('test-data/saucedemo/xlsx/products.xlsx', 'Sheet1');
  const productName = productRow.product //?? Object.values(productRow)[0];
  await productsCatalogPage.addToCartByProduct(String(productName));
  const count = (await productsCatalogPage.getCartCount())?.trim() ?? '0';
  expect(Number(count)).toBe(1);
});