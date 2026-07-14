export class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.cartItems = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  cartItemByName(productName) {
    return this.cartItems.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(productName)
    });
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}