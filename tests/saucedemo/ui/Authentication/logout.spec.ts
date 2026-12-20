import { test, expect } from '../../../../fixtures/fixtures.ts';
import { LoginPage } from '../../../../pages/saucedemo/authentication/LoginPage';
import { ProductsCatalogPage } from '../../../../pages/saucedemo/products-catalog/ProductsCatalogPage';
import { getFirstRow } from '../../../../utils/saucedemo/excelReader';


const testData = getFirstRow('test-data/saucedemo/xlsx/standarduser-credentials.xlsx', 'Sheet1');

test('Logout scenario', async({loginPage,page}) => {
	await loginPage.login(testData.username,testData.password);
	// Click sidebar icon to show sidebar menu
	const productsCatalog = new ProductsCatalogPage(page);
	await productsCatalog.openSidebar();
	// Click logout
	await productsCatalog.logout();
	await loginPage.assertLoginLogoVisible();
	
});