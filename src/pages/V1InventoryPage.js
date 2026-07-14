export class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */

  constructor(page) {
    this.page = page;
    this.inventoryItems = page.getByTestId('inventory-item-description');
  }

  productByName(productName) {
    return this.inventoryItems.filter({ 
      has: this.page.getByTestId('inventory-item-name').getByText(productName) 
    });
  }

  async addProductToCart(productName) {
    await this.productByName(productName).getByRole('button', { name: 'Add to cart' }).click();
  };

  async removeProductFromCart() {};

  async verifyProductInCart(productName) {};

  async verifyProductNotInCart(productName) {};

  async navigateToCart() {};

  async navigateToProductPage(productName) {
    await this.productByName(productName).getByRole('link', { name: productName }).click();
  };

}