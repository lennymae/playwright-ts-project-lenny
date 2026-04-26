import { Page, Locator } from '@playwright/test';

export class ProductsCatalogPage {
  readonly page: Page;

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

  async addFirstItemToCart() {
    await this.addToCartButton.first().click();
  }


  async getCartCount() {
    return await this.shoppingCartBadge.textContent();
  }
}