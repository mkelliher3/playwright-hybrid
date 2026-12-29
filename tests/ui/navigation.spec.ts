// import { test, expect } from '@playwright/test';
// import { PlaywrightBlocker } from "@ghostery/adblocker-playwright";
// import fetch from "cross-fetch";

// test.beforeEach(async ({ page }) => {
//     const blocker = await PlaywrightBlocker.fromPrebuiltAdsAndTracking(fetch);
//     await blocker.enableBlockingInPage(page);
//     await page.goto('/');
// });

// test('main navigation links are available', async ({ page }) => {
//     await expect(page.getByRole('link', { name: 'Products' })).toBeVisible();
//     await expect(page.getByRole('link', { name: 'Cart' })).toBeVisible();
//     await expect(page.getByRole('link', { name: 'Signup / Login' })).toBeVisible();
// });

// test('navigates to the products page', async ({ page }) => {
//     await page.getByRole('link', { name: 'Products' }).click();

//     await expect(page).toHaveURL(/\/products/);
//     await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();
// });

// test('finds a specific product', async ({ page }) => {
//     await page.goto('/products');

//     const product = page.locator('.product-image-wrapper').filter({ hasText: 'Blue Top' });

//     await expect(product).toHaveCount(1);
//     await product.getByRole('link', { name: 'View Product' }).click();
//     await expect(page.getByRole('heading', { name: 'Blue Top' })).toBeVisible();
// });