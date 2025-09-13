import { test, expect } from '@playwright/test';


test("add product to cart", async({page}) => {
  await page.goto('https://ps.arabiemart.com');
  await expect(page).toHaveURL('https://ps.arabiemart.com');
  await page.waitForTimeout(1000);


  await page.getByRole('link', { name: 'iphone 16 pro max 256GB' }).click();
  await expect(page).toHaveTitle(/iphone 16 pro max 256GB/);
  await page.waitForTimeout(1000);


//  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.locator('xpath=/html/body/div/main/article/div[5]/form/div/div/div[2]/div[1]/div/button').click();
  await expect(page.getByRole('link', { name: 'iphone 16 pro max 256GB black' })).toBeVisible();
  await page.waitForTimeout(1000);


  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.waitForTimeout(1000);

// write email & passowrd
  await page.locator('#email').fill('email');
  await page.waitForTimeout(500);
  await page.locator('#password').fill('password');


  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Log In' }).click();


  await expect(page.getByRole('heading', { name: 'Checkout for order' })).toBeVisible();
  await page.waitForTimeout(1000);

})