import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { CartPage } from '../src/pages/CartPage';

test.describe('Inventory and Cart Management', () => {
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('Scenario 1: Add a Single Item to the Cart', async ({ page }) => {
    const targetItem = 'Sauce Labs Backpack';
    await inventoryPage.addProductToCart(targetItem);

    const itemButton = inventoryPage.productByName(targetItem).getByRole('button');
    await expect(itemButton).toHaveText('Remove');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('Scenario 2: Verify Added Item Appears on the Cart Page', async ({ page }) => {
    const targetItem = 'Sauce Labs Backpack';
    await inventoryPage.addProductToCart(targetItem);
    await inventoryPage.navigateToCart();

    await expect(page).toHaveURL('/cart.html');
    const itemInCart = cartPage.cartItemByName(targetItem);
    await expect(itemInCart).toBeVisible();
    await expect(itemInCart.getByTestId('inventory-item-price')).toHaveText('$29.99');
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  test('Scenario 3: Add and Verify Multiple Items', async ({ page }) => {
    const items = ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt'];
    
    let expectedCount = 1;
    for (const item of items) {
      await inventoryPage.addProductToCart(item);
      await expect(inventoryPage.cartBadge).toHaveText(String(expectedCount));
      expectedCount++;
    }

    await inventoryPage.navigateToCart();
    for (const item of items) {
      await expect(cartPage.cartItemByName(item)).toBeVisible();
    }
  });

  test('Scenario 4: Remove an Item from the Inventory Page', async ({ page }) => {
    const targetItem = 'Sauce Labs Backpack';
    await inventoryPage.addProductToCart(targetItem);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeProductFromCart(targetItem);
    await expect(inventoryPage.productByName(targetItem).getByRole('button')).toHaveText('Add to cart');
    await expect(inventoryPage.cartBadge).not.toBeVisible();
  });
});