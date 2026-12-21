import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/saucedemo/authentication/LoginPage';
import { ProductsCatalogPage } from '../pages/saucedemo/products-catalog/ProductsCatalogPage';
import { CartPage } from '../pages/saucedemo/cart-management/CartPage';


type MyFixtures = {
  loginPage: LoginPage;
  productsCatalogPage: ProductsCatalogPage;
  cartPage: CartPage;
};


export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  productsCatalogPage: async ({ page }, use) => {
    const productsCatalogPage = new ProductsCatalogPage(page);
    await use(productsCatalogPage);
  },
  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  }
});
export { expect } from '@playwright/test';