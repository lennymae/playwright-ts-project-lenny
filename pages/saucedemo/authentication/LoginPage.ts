// pages/LoginPage.ts
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly appLogo: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator('input[name="user-name"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[type="submit"]');
    this.homeAppLogo = page.locator('div[class="app_logo"]');
	this.loginAppLogo = page.locator('div[class="login_logo"]');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }
  
  //Enter username and password
  async enterUsernameAndPass(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }
  
  //Click login button
  async clickLoginButton() {
  	await this.loginButton.click();
  }
  async assertProductsCatalogLogoVisible() {
    await expect(this.homeAppLogo).toBeVisible();
  }
  
  async assertLoginLogoVisible() {
    await expect(this.loginAppLogo).toBeVisible();
  }
   //Login to application
  async login(username: string, password: string) {
	await this.page.goto('https://www.saucedemo.com/');
	await this.usernameInput.fill(username);
	await this.passwordInput.fill(password);
	await this.loginButton.click();
	await expect(this.homeAppLogo).toBeVisible();
  }
  
}