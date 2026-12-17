const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');
const { SearchPage } = require('../pages/SearchPage');
const { CartPage } = require('../pages/CartPage');
const { OPC } = require('../pages/OPC');
const { OrderConfirmationPage } = require('../pages/OrderConfirmationPage');


test('register@E2E', async ({ page }) => {
  
   const productName=process.env.PRODUCT
   const username=process.env.EMAIL
   const password=process.env.PASSWORD




  await page.goto('/')

  const homePage = new HomePage(page);
  await homePage.login_navigation();

  const loginPage = new LoginPage(page);
  await loginPage.login(username, password);

  await homePage.search(productName);
  const searchPage = new SearchPage(page);
  await searchPage.openProduct(productName);

  

  const cartPage = new CartPage(page);
  await cartPage.openCart();
  await cartPage.proceedToCheckout();

  const checkoutPage = new OPC(page);
  await checkoutPage.opc_checkout_billing_saved()
  const orderConfirmationPage = new OrderConfirmationPage(page);
  await orderConfirmationPage.verifyOrderSuccessMessage();
});
