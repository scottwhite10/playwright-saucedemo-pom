export class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.inventoryContainer = page.locator('#inventory_container').first();
    this.inventoryItems = page.getByTestId('inventory-item-description');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  productByName(productName) {
    return this.inventoryItems.filter({ 
      has: this.page.getByTestId('inventory-item-name').getByText(productName) 
    });
  }

  async addProductToCart(productName) {
    await this.productByName(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName) {
    await this.productByName(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async navigateToCart() {
    await this.cartLink.click();
  }
}