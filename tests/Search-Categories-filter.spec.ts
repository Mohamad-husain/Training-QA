import { test, expect } from '@playwright/test';

test("Search + Categories + Filter", async ({ page }) => {
    await page.goto("https://ps.arabiemart.com");
    await expect(page).toHaveURL("https://ps.arabiemart.com");
    await page.waitForTimeout(1000);

    await page.getByRole('link', { name: 'Electronics' }).hover();
    await expect(page.locator('#Electronics-drop-down')).toBeVisible();
    await page.waitForTimeout(1000);
    await page.getByRole('link', { name: 'Computers' }).click();
    await expect(page).toHaveURL(/computers/);
    await page.waitForTimeout(1000);


    await page.getByRole('textbox', { name: 'Search' }).fill('laptop');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter');
    const products = page.locator('xpath=/html/body/div[1]/main/div[2]/div/main/div[2]/div[2]/*');
    const count = await products.count();
    expect(count).toBeGreaterThan(0);
    await page.waitForTimeout(1000);


    const sortDropdown = page.locator('#sort_by');
    await sortDropdown.selectOption({ label: "Price (lowest first)" });
    await page.waitForTimeout(4000);


    const minPriceInput = page.locator('input[placeholder="min"]');
    await minPriceInput.focus();
    await minPriceInput.press("ArrowUp");
    await page.waitForTimeout(2000);
    await minPriceInput.press("ArrowDown");
    await page.waitForTimeout(2000);


    const maxPriceInput = page.locator('input[placeholder="max"]');
    await maxPriceInput.focus();
    await maxPriceInput.press('ArrowUp');
    await page.waitForTimeout(2000);
    await maxPriceInput.press("ArrowDown");
    await page.waitForTimeout(2000);


    // await minPriceInput.fill("25")
    // await page.waitForTimeout(2000);


    const brandsDropdown = page.getByText('All brands Toggle')
    await brandsDropdown.click();
    await page.waitForTimeout(2000);
    await page.locator('#brands_samsung').check();
    await page.waitForTimeout(2000);
    await page.locator('#brands_apple').check();
    await page.waitForTimeout(2000);


});




