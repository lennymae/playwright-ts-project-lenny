import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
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
    this.shoppingCartButton = page.locator('#shopping_cart_container a');
    this.shoppingCartBadge = page.locator('#shopping_cart_container .shopping_cart_badge');
    this.removeProduct = page.locator('.inventory_item');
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

  async goToAbout() {
    await this.sidebarAboutLink.click();
  }

  async logout() {
    await this.sidebarLogoutLink.click();
  }

  async resetAppState() {
    await this.sidebarResetAppStateLink.click();
  }

  // Return the Remove button locator for a product whose name is in the sibling .inventory_item_name
  async RemoveButtonByProduct(productName: string) {
    const button = this.page.locator(`.cart_item_label:has(.inventory_item_name:has-text("${productName}")) button:has-text("Remove")`);
	await button.first().click();
  }
  
  }