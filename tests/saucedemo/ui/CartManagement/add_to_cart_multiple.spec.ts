import { test, expect } from '../../../../fixtures/fixtures.ts';
import { LoginPage } from '../../../../pages/saucedemo/authentication/LoginPage';
import { ProductsCatalogPage } from '../../../../pages/saucedemo/products-catalog/ProductsCatalogPage';
import { getFirstRow, getAllRows } from '../../../../utils/saucedemo/excelReader';

const testData = getFirstRow('test-data/saucedemo/xlsx/standarduser-credentials.xlsx', 'Sheet1');

test('Add to cart multiple items', async({page}) => {

	const loginPage = new LoginPage(page);
	await loginPage.login(testData.username, testData.password);
	const productsCatalogPage = new ProductsCatalogPage(page);
	
	// Retrieve all rows from the products file
	const rows = getAllRows('test-data/saucedemo/xlsx/products.xlsx', 'Sheet1');
	let numOfProduct =0;
	
	// Iterate over each row and add the product to the cart
	for (const row of rows) {
		await productsCatalogPage.addToCartByProduct(String(row.product));
		numOfProduct++;
	}
	const count = (await productsCatalogPage.getCartCount())?.trim() ?? '0';
	expect(Number(count)).toBe(numOfProduct);
	
});