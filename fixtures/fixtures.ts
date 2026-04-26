import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/saucedemo/authentication/LoginPage';
import { ProductsCatalogPage } from '../pages/saucedemo/products-catalog/ProductsCatalogPage';


type MyFixtures = {
  loginPage: LoginPage;
  productsCatalogPage: ProductsCatalogPage;
};


export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  // Provide ProductsCatalogPage in case tests need it.
  productsCatalogPage: async ({ page }, use) => {
    const productsCatalogPage = new ProductsCatalogPage(page);
    await use(productsCatalogPage);
  }
});
export { expect } from '@playwright/test';