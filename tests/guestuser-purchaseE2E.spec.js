const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');
const { SearchPage } = require('../pages/SearchPage');
const { CartPage } = require('../pages/CartPage');
const { OPC } = require('../pages/OPC');
const { OrderConfirmationPage } = require('../pages/OrderConfirmationPage');


test('guest@E2E', async ({ page }) => {
  
  
  const productName=process.env.PRODUCT
 



  await page.goto('/')
  
  const searchPage = new SearchPage(page);
  await searchPage.openProduct(productName);

 

  const cartPage = new CartPage(page);
  await cartPage.openCart();
  await cartPage.proceedToCheckout();

  await page.getByText('Checkout as Guest').click();

  const checkoutPage = new OPC(page);
  await checkoutPage.opc_checkout_billing('shyam', 'kumar', 'shyam.kumar@example.com', 'ABC Corp', 'United States', 'California', 'Los Angeles', '123 Main St', 'Apt 4B', '90210', '555-1234', '555-5678');
  
  const orderConfirmationPage = new OrderConfirmationPage(page);
  await orderConfirmationPage.verifyOrderSuccessMessage();
});
