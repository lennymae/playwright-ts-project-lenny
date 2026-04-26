import type { Page } from '@playwright/test';
import homeSel from '../../elements/saucedemo/ItemCatalogue/saucedemo_homepage.json';

export async function addToCartByProduct(page: Page, productName: string) {
  const item = page.locator(homeSel.itemContainer, { hasText: productName });
  await item.locator(homeSel.addToCartButton).click();
}
