import { test, expect, Page } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

const login = (page: Page, user = 'standard_user') => new LoginPage(page).login(user);
const addItem = (page: Page) => page.getByRole('button', { name: 'Add to cart' }).first().click();

test('standard user can log in', async ({ page }) => {
  await login(page);
  await expect(page).toHaveURL(/inventory/);
});

test('locked out user sees an error', async ({ page }) => {
  await login(page, 'locked_out_user');
  await expect(page.locator('[data-test="error"]')).toContainText('locked out');
});

test('add to cart', async ({ page }) => {
  await login(page);
  await addItem(page);
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('remove from cart', async ({ page }) => {
  await login(page);
  await addItem(page);
  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.locator('.shopping_cart_badge')).toBeHidden();
});

test('checkout', async ({ page }) => {
  await login(page);
  await addItem(page);
  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Binisha');
  await page.getByPlaceholder('Last Name').fill('Malla');
  await page.getByPlaceholder('Zip/Postal Code').fill('33700');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});