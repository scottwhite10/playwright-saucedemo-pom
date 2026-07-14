import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';

test.describe('Authentication Flows', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('Scenario 1: Successful Login with Valid Credentials', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    
    // Using Env Variables for secure ADO implementation
    const username = process.env.SAUCE_USERNAME || 'standard_user';
    const password = process.env.SAUCE_PASSWORD || 'secret_sauce';
    
    await loginPage.login(username, password);

    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.inventoryContainer).toBeVisible();
    await expect(inventoryPage.cartLink).toBeVisible();
    
    //Verify at least one add to cart button
    await expect(page.getByRole('button', { name: 'Add to cart' }).first()).toBeVisible();
  });

  test('Scenario 2: Failed Login with Locked-Out User', async ({ page }) => {
    const lockedUser = process.env.LOCKED_OUT_USER || 'locked_out_user';
    const password = process.env.SAUCE_PASSWORD || 'secret_sauce';

    await loginPage.login(lockedUser, password);

    // Should remain on login route
    await expect(page).toHaveURL('/'); 
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Sorry, this user has been locked out.');
  });

  test('Scenario 3: Failed Login with Invalid Credentials', async ({ page }) => {
    await loginPage.login('invalid_user_spec', 'wrong_password');

    await expect(page).toHaveURL('/');
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
  });
});