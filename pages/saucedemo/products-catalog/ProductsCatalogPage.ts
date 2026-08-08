import { Page, Locator, expect } from '@playwright/test';

export class ProductsCatalogPage {
  readonly page: Page;
  readonly homeAppLogo: Locator;

  // Locators
  readonly sidebarToggle: Locator;
  readonly sidebarAllItemLink: Locator;
  readonly sidebarAboutLink: Locator;
  readonly sidebarLogoutLink: Locator;
  readonly sidebarResetAppStateLink: Locator;

  readonly productSortButton: Locator;
  readonly shoppingCartButton: Locator;
  readonly shoppingCartBadge: Locator;
  readonly itemContainer: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.homeAppLogo = page.locator('div[class="app_logo"]');
    this.sidebarToggle = page.locator('#react-burger-menu-btn');
    this.sidebarAllItemLink = page.locator('#inventory_sidebar_link');
    this.sidebarAboutLink = page.locator('#about_sidebar_link');
    this.sidebarLogoutLink = page.locator('#logout_sidebar_link');
    this.sidebarResetAppStateLink = page.locator('#reset_sidebar_link');

    this.productSortButton = page.locator('#header_container select.product_sort_container');

    this.shoppingCartButton = page.locator('#shopping_cart_container a');
    this.shoppingCartBadge = page.locator('#shopping_cart_container .shopping_cart_badge');

    this.itemContainer = page.locator('.inventory_item');
    this.addToCartButton = page.locator('button.btn_inventory');
  }

  // Actions

  async assertProductsCatalogLogoVisible() {
    await expect(this.homeAppLogo).toBeVisible();
  }

  async openSidebar() {
    await this.sidebarToggle.click();
  }

  async goToAllItems() {
    await this.sidebarAllItemLink.click();
  }

  async logout() {
    await this.sidebarLogoutLink.click();
  }

  async resetAppState() {
    await this.sidebarResetAppStateLink.click();
  }

  async sortProducts() {
    await this.productSortButton.click();
  }

  async openCart() {
    await this.shoppingCartButton.click();
  }

  //  async addFirstItemToCart() {
  //    await this.addToCartButton.first().click();
  //  }

  async getCartCount() {
    return await this.shoppingCartBadge.textContent();
  }

  // Return the Add to Cart button locator for a product whose name is in the sibling .inventory_item_name
  getAddToCartButtonByProduct(productName: string): Locator {
    // Uses Playwright :has() and :has-text() to scope to the correct inventory_item
    return this.page.locator(`.inventory_item:has(.inventory_item_name:has-text("${productName}")) button.btn_inventory`);
  }

  // Add a product to cart by visible product name (uses the more specific locator above)
  async addToCartByProduct(productName: string) {
    const button = this.getAddToCartButtonByProduct(productName);
    const count = await button.count();
 //   if (count === 0) {
 //     throw new Error(`Add to Cart button for product "${productName}" not found`);
 //   }
    await button.first().click();
  }
}