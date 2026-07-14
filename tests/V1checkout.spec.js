// import { test, expect } from '@playwright/test';
// import { LoginPage } from '../src/pages/V1LoginPage';
// import { InventoryPage } from '../src/pages/V1InventoryPage';

// test('Add products and verify in cart', async ({ page }) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.navigate();
//     await loginPage.login('standard_user', 'secret_sauce');
//     await expect(page).toHaveURL('/inventory.html');

//     const inventoryPage = new InventoryPage(page);
//     await inventoryPage.addProductFromProductPage('Sauce Labs Backpack');

//     await page.waitForTimeout(1000); // Wait for 1 second to ensure the product is added to the cart
// })