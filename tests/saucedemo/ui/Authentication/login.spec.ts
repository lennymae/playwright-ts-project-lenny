import { test, expect } from '../../../../fixtures/fixtures.ts';
import { getFirstRow } from '../../../../utils/saucedemo/excelReader';


const testData = getFirstRow('test-data/saucedemo/xlsx/standarduser-credentials.xlsx', 'Sheet1');

test('Login scenario', async ({ page,loginPage,productsCatalogPage}) => {
  //Go to site
  await loginPage.goto();
  // Login using standard user
  await loginPage.enterUsernameAndPass(testData.username,testData.password);
  await loginPage.clickLoginButton();
  // Wait for navigation or specific element that confirms login
  await productsCatalogPage.assertProductsCatalogLogoVisible();
});