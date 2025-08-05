import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('has title', async ({ page }) => {
  // await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Swag Labs");
});

test('Sucesso no login', async ({ page }) => {
  // await page.goto('https:/
  // www.saucedemo.com/');
  await page.fill('input[id="user-name"]', 'standard_user');
  await page.fill('input[id="password"]', 'secret_sauce');
  await page.click('input[id="login-button"]');

  await expect(page.locator('//*[@id="header_container"]/div[2]/span')).toHaveText("Products");
});

// test('Adicionando item no carrinho', async ({ page }) => {
//   await page.goto('https://www.saucedemo.com/');
//   await page.fill('input[id="user-name"]', 'standard_user');
//   await page.fill('input[id="password"]', 'secret_sauce');
// })

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
