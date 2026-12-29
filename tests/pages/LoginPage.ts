import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async login(user: string) {
    await this.page.goto('https://www.saucedemo.com/');
    await this.page.getByPlaceholder('Username').fill(user);
    await this.page.getByPlaceholder('Password').fill('secret_sauce');
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}