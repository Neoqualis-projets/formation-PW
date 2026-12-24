import { test, expect } from '@playwright/test';
import connexion from '../data/connexion.json';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(connexion.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(connexion.password);
  await page.locator('[data-test="password"]').press('Enter');
  await expect(page.locator('[data-test="title"]')).toBeVisible();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('amer');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('athmane');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('06000');
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('[data-test="inventory-item-price"]')).toBeVisible();
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
  await expect(page.locator('div').nth(4)).toBeVisible();
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});