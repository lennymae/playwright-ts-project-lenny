import { test, expect } from '../../../../fixtures/fixtures.ts';
import { getFirstRow } from '../../../../utils/saucedemo/excelReader';

const testData = getFirstRow('test-data/saucedemo/xlsx/standarduser-credentials.xlsx', 'Sheet1');

test('Remove cart item scenario', async ({ page,loginPage,cartPage,productsCatalogPage }) => {
  // Login
  //const loginPage = new LoginPage(page);
  //await LoginPage.login(testData.username,testData.password);
  await loginPage.login(testData.username,testData.password);
  // Add 1 product to cart
  const productRow = getFirstRow('test-data/saucedemo/xlsx/products.xlsx', 'Sheet1');
  const productName = productRow.product //?? Object.values(productRow)[0];
  await productsCatalogPage.addToCartByProduct(String(productName));
  const count = (await productsCatalogPage.getCartCount())?.trim() ?? '0';
  expect(Number(count)).toBe(1);
  
  //Remove item in the cart
	await productsCatalogPage.openCart();
	await cartPage.RemoveButtonByProduct(productName);
	await expect(cartPage.shoppingCartBadge).toBeHidden();
	
});