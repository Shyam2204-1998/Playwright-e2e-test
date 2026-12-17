# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: guestuser-purchaseE2E.spec.js >> guest@E2E
- Location: tests\guestuser-purchaseE2E.spec.js:10:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#add-to-cart-button-31')

```

# Test source

```ts
  1  | exports.CartPage = class CartPage {
  2  | 
  3  |     constructor(page) {
  4  |         this.page = page;
  5  | 
  6  |         // Initialize locators
  7  |         this.addToCartButton = page.locator('#add-to-cart-button-31');
  8  |         this.shoppingCartLink = page.locator('//a[normalize-space()="shopping cart"]')
  9  |         this.termsOfService = page.locator('#termsofservice');
  10 |         this.checkoutButton = page.locator('#checkout');
  11 |     }
  12 | 
  13 |     async openCart() {
> 14 |         await this.addToCartButton.click();
     |                                    ^ Error: locator.click: Test timeout of 30000ms exceeded.
  15 |         await this.shoppingCartLink.click();
  16 |     }
  17 | 
  18 |     async proceedToCheckout() {
  19 |         await this.termsOfService.check();
  20 |         await this.checkoutButton.click();
  21 |     }
  22 | };
```