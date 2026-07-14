import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';

test.describe('Checkout Flow Verification', () => {
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.navigateToCart();
  });

  test('Scenario 1: Successful End-to-End Checkout', async ({ page }) => {
    await cartPage.clickCheckout();
    await expect(page).toHaveURL('/checkout-step-one.html');

    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await expect(page).toHaveURL('/checkout-step-two.html');
    
    // Confirm summary details are visible
    await expect(page.getByTestId('subtotal-label')).toBeVisible();
    await expect(page.getByTestId('tax-label')).toBeVisible();

    await checkoutPage.clickFinish();
    await expect(page).toHaveURL('/checkout-complete.html');
    await expect(checkoutPage.successHeader).toHaveText('Thank you for your order!');
  });

  test('Scenario 2: Checkout Validation Form Failures', async ({ page }) => {
    await cartPage.clickCheckout();

    // 1. Leave required fields empty
    await checkoutPage.fillInformation('', '', '');
    await expect(page).toHaveURL('/checkout-step-one.html'); // Prevent progression
    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');

    // 2. Clear out error and pass dynamic information
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await expect(page).toHaveURL('/checkout-step-two.html');

    await checkoutPage.clickFinish();
    await expect(page).toHaveURL('/checkout-complete.html');
    await expect(checkoutPage.successHeader).toHaveText('Thank you for your order!');
  });
});