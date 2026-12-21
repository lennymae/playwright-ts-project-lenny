import { test, expect } from '../../../../fixtures/fixtures.ts';
import { getFirstRow } from '../../../../utils/saucedemo/excelReader';


const testData = getFirstRow('test-data/saucedemo/xlsx/standarduser-credentials.xlsx', 'Sheet1');

test('Logout scenario', async({loginPage,page,productsCatalogPage}) => {
	await loginPage.login(testData.username,testData.password);
	// Click sidebar icon to show sidebar menu
	await productsCatalogPage.openSidebar();
	// Click logout
	await productsCatalogPage.logout();
	await loginPage.assertLoginLogoVisible();
	
});