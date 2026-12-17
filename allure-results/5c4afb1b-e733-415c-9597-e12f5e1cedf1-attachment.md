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
  - waiting for locator('//a[normalize-space()="shopping cart"]')

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - generic [ref=f1e4]:
      - link [ref=f1e6] [cursor=pointer]:
        - /url: /
        - img "Tricentis Demo Web Shop" [ref=f1e7]
      - list [ref=f1e10]:
        - listitem [ref=f1e11]:
          - link "Register" [ref=f1e12] [cursor=pointer]:
            - /url: /register
        - listitem [ref=f1e13]:
          - link "Log in" [ref=f1e14] [cursor=pointer]:
            - /url: /login
        - listitem [ref=f1e15]:
          - link "Shopping cart (0)" [ref=f1e16] [cursor=pointer]:
            - /url: /cart
            - generic [ref=f1e17]: Shopping cart
            - generic [ref=f1e18]: (0)
        - listitem [ref=f1e19]:
          - link "Wishlist (0)" [ref=f1e20] [cursor=pointer]:
            - /url: /wishlist
            - generic [ref=f1e21]: Wishlist
            - generic [ref=f1e22]: (0)
      - generic [ref=f1e24]:
        - status [ref=f1e25]
        - textbox [ref=f1e26]: Search store
        - button "Search" [ref=f1e27] [cursor=pointer]
    - list [ref=f1e29]:
      - listitem [ref=f1e30]:
        - link "Books" [ref=f1e31] [cursor=pointer]:
          - /url: /books
      - listitem [ref=f1e32]:
        - link "Computers" [ref=f1e33] [cursor=pointer]:
          - /url: /computers
      - listitem [ref=f1e34]:
        - link "Electronics" [ref=f1e35] [cursor=pointer]:
          - /url: /electronics
      - listitem [ref=f1e36]:
        - link "Apparel & Shoes" [ref=f1e37] [cursor=pointer]:
          - /url: /apparel-shoes
      - listitem [ref=f1e38]:
        - link "Digital downloads" [ref=f1e39] [cursor=pointer]:
          - /url: /digital-downloads
      - listitem [ref=f1e40]:
        - link "Jewelry" [ref=f1e41] [cursor=pointer]:
          - /url: /jewelry
      - listitem [ref=f1e42]:
        - link "Gift Cards" [ref=f1e43] [cursor=pointer]:
          - /url: /gift-cards
    - generic:
      - generic [ref=f1e46]:
        - generic [ref=f1e47]:
          - strong [ref=f1e49]: Categories
          - list [ref=f1e51]:
            - listitem [ref=f1e52]:
              - link "Books" [ref=f1e53] [cursor=pointer]:
                - /url: /books
            - listitem [ref=f1e54]:
              - link "Computers" [ref=f1e55] [cursor=pointer]:
                - /url: /computers
              - list [ref=f1e56]:
                - listitem [ref=f1e57]:
                  - link "Desktops" [ref=f1e58] [cursor=pointer]:
                    - /url: /desktops
                - listitem [ref=f1e59]:
                  - link "Notebooks" [ref=f1e60] [cursor=pointer]:
                    - /url: /notebooks
                - listitem [ref=f1e61]:
                  - link "Accessories" [ref=f1e62] [cursor=pointer]:
                    - /url: /accessories
            - listitem [ref=f1e63]:
              - link "Electronics" [ref=f1e64] [cursor=pointer]:
                - /url: /electronics
            - listitem [ref=f1e65]:
              - link "Apparel & Shoes" [ref=f1e66] [cursor=pointer]:
                - /url: /apparel-shoes
            - listitem [ref=f1e67]:
              - link "Digital downloads" [ref=f1e68] [cursor=pointer]:
                - /url: /digital-downloads
            - listitem [ref=f1e69]:
              - link "Jewelry" [ref=f1e70] [cursor=pointer]:
                - /url: /jewelry
            - listitem [ref=f1e71]:
              - link "Gift Cards" [ref=f1e72] [cursor=pointer]:
                - /url: /gift-cards
        - generic [ref=f1e73]:
          - strong [ref=f1e75]: Manufacturers
          - list [ref=f1e77]:
            - listitem [ref=f1e78]:
              - link "Tricentis" [ref=f1e79] [cursor=pointer]:
                - /url: /tricentis
        - generic [ref=f1e80]:
          - strong [ref=f1e82]: Newsletter
          - generic [ref=f1e84]:
            - text: "Sign up for our newsletter:"
            - textbox [ref=f1e86]
            - button "Subscribe" [ref=f1e88] [cursor=pointer]
      - generic [ref=f1e89]:
        - list [ref=f1e91]:
          - listitem [ref=f1e92]:
            - link "Home" [ref=f1e94] [cursor=pointer]:
              - /url: /
            - text: /
          - listitem [ref=f1e95]:
            - link "Computers" [ref=f1e97] [cursor=pointer]:
              - /url: /computers
            - text: /
          - listitem [ref=f1e98]:
            - link "Notebooks" [ref=f1e100] [cursor=pointer]:
              - /url: /notebooks
            - text: /
          - listitem [ref=f1e101]:
            - strong [ref=f1e102]: 14.1-inch Laptop
        - generic [ref=f1e106]:
          - generic [ref=f1e107]:
            - img "Picture of 14.1-inch Laptop" [ref=f1e110]
            - generic [ref=f1e111]:
              - heading "14.1-inch Laptop" [level=1] [ref=f1e113]
              - generic [ref=f1e114]: Unique Asian-influenced imprint wraps the laptop both inside and out
              - generic [ref=f1e115]: "Availability: In stock"
              - generic [ref=f1e120]:
                - link "2304 review(s)" [ref=f1e121] [cursor=pointer]:
                  - /url: /productreviews/31
                - text: "|"
                - link "Add your review" [ref=f1e122] [cursor=pointer]:
                  - /url: /productreviews/31
              - generic [ref=f1e123]: "1590.00"
              - generic [ref=f1e126]:
                - text: "Qty:"
                - textbox "Qty:" [ref=f1e127]: "1"
                - button "Add to cart" [active] [ref=f1e128] [cursor=pointer]
              - button "Email a friend" [ref=f1e130] [cursor=pointer]
              - button "Add to compare list" [ref=f1e132] [cursor=pointer]
            - paragraph [ref=f1e134]: Optimize your mobility with a BrightView 14.1-inch display that has the same viewable area as a 15.4-inch screen--in a notebook that weighs a pound less. Encouraging more direct interaction, the backlit media control panel responds to the touch or sweep of a finger. Control settings for audio and video playback from up to 10 feet away with the included HP remote, then store it conveniently in the PC card slot.
          - generic [ref=f1e135]:
            - generic [ref=f1e136]:
              - strong [ref=f1e138]: Products specifications
              - table [ref=f1e139]:
                - rowgroup [ref=f1e143]:
                  - row [ref=f1e144]:
                    - cell "Screensize" [ref=f1e145]
                    - cell "14.1''" [ref=f1e146]
                  - row [ref=f1e147]:
                    - cell "CPU Type" [ref=f1e148]
                    - cell "Intel" [ref=f1e149]
                  - row [ref=f1e150]:
                    - cell "Memory" [ref=f1e151]
                    - cell "3 GB" [ref=f1e152]
                  - row [ref=f1e153]:
                    - cell "Hardrive" [ref=f1e154]
                    - cell "250 GB" [ref=f1e155]
            - generic [ref=f1e156]:
              - strong [ref=f1e158]: Product tags
              - generic:
                - list:
                  - listitem [ref=f1e159]:
                    - link "nice" [ref=f1e160] [cursor=pointer]:
                      - /url: /producttag/1/nice
                    - text: (6)
                  - listitem [ref=f1e161]: ","
                  - listitem [ref=f1e162]:
                    - link "computer" [ref=f1e163] [cursor=pointer]:
                      - /url: /producttag/6/computer
                    - text: (10)
                  - listitem [ref=f1e164]: ","
                  - listitem [ref=f1e165]:
                    - link "compact" [ref=f1e166] [cursor=pointer]:
                      - /url: /producttag/9/compact
                    - text: (3)
            - generic [ref=f1e167]:
              - strong [ref=f1e169]: Customers who bought this item also bought
              - generic [ref=f1e171]:
                - link [ref=f1e173] [cursor=pointer]:
                  - /url: /simple-computer
                  - img "Picture of Simple Computer" [ref=f1e174]
                - generic [ref=f1e175]:
                  - heading [level=2] [ref=f1e176]:
                    - link "Simple Computer" [ref=f1e177] [cursor=pointer]:
                      - /url: /simple-computer
                  - generic "418 review(s)" [ref=f1e178]
                  - generic [ref=f1e181]:
                    - generic [ref=f1e182]: "800.00"
                    - button "Add to cart" [ref=f1e185] [cursor=pointer]
              - generic [ref=f1e187]:
                - link [ref=f1e189] [cursor=pointer]:
                  - /url: /build-your-own-expensive-computer-2
                  - img "Picture of Build your own expensive computer" [ref=f1e190]
                - generic [ref=f1e191]:
                  - heading [level=2] [ref=f1e192]:
                    - link "Build your own expensive computer" [ref=f1e193] [cursor=pointer]:
                      - /url: /build-your-own-expensive-computer-2
                  - generic "530 review(s)" [ref=f1e194]
                  - generic [ref=f1e197]:
                    - generic [ref=f1e198]: "1800.00"
                    - button "Add to cart" [ref=f1e201] [cursor=pointer]
              - generic [ref=f1e203]:
                - link [ref=f1e205] [cursor=pointer]:
                  - /url: /build-your-cheap-own-computer
                  - img "Picture of Build your own cheap computer" [ref=f1e206]
                - generic [ref=f1e207]:
                  - heading [level=2] [ref=f1e208]:
                    - link "Build your own cheap computer" [ref=f1e209] [cursor=pointer]:
                      - /url: /build-your-cheap-own-computer
                  - generic "1009 review(s)" [ref=f1e210]
                  - generic [ref=f1e213]:
                    - generic [ref=f1e214]: "800.00"
                    - button "Add to cart" [ref=f1e217] [cursor=pointer]
  - generic [ref=f1e218]:
    - generic [ref=f1e219]:
      - generic [ref=f1e220]:
        - heading "Information" [level=3] [ref=f1e221]
        - list [ref=f1e222]:
          - listitem [ref=f1e223]:
            - link "Sitemap" [ref=f1e224] [cursor=pointer]:
              - /url: /sitemap
          - listitem [ref=f1e225]:
            - link "Shipping & Returns" [ref=f1e226] [cursor=pointer]:
              - /url: /shipping-returns
          - listitem [ref=f1e227]:
            - link "Privacy Notice" [ref=f1e228] [cursor=pointer]:
              - /url: /privacy-policy
          - listitem [ref=f1e229]:
            - link "Conditions of Use" [ref=f1e230] [cursor=pointer]:
              - /url: /conditions-of-use
          - listitem [ref=f1e231]:
            - link "About us" [ref=f1e232] [cursor=pointer]:
              - /url: /about-us
          - listitem [ref=f1e233]:
            - link "Contact us" [ref=f1e234] [cursor=pointer]:
              - /url: /contactus
      - generic [ref=f1e235]:
        - heading "Customer service" [level=3] [ref=f1e236]
        - list [ref=f1e237]:
          - listitem [ref=f1e238]:
            - link "Search" [ref=f1e239] [cursor=pointer]:
              - /url: /search
          - listitem [ref=f1e240]:
            - link "News" [ref=f1e241] [cursor=pointer]:
              - /url: /news
          - listitem [ref=f1e242]:
            - link "Blog" [ref=f1e243] [cursor=pointer]:
              - /url: /blog
          - listitem [ref=f1e244]:
            - link "Recently viewed products" [ref=f1e245] [cursor=pointer]:
              - /url: /recentlyviewedproducts
          - listitem [ref=f1e246]:
            - link "Compare products list" [ref=f1e247] [cursor=pointer]:
              - /url: /compareproducts
          - listitem [ref=f1e248]:
            - link "New products" [ref=f1e249] [cursor=pointer]:
              - /url: /newproducts
      - generic [ref=f1e250]:
        - heading "My account" [level=3] [ref=f1e251]
        - list [ref=f1e252]:
          - listitem [ref=f1e253]:
            - link "My account" [ref=f1e254] [cursor=pointer]:
              - /url: /customer/info
          - listitem [ref=f1e255]:
            - link "Orders" [ref=f1e256] [cursor=pointer]:
              - /url: /customer/orders
          - listitem [ref=f1e257]:
            - link "Addresses" [ref=f1e258] [cursor=pointer]:
              - /url: /customer/addresses
          - listitem [ref=f1e259]:
            - link "Shopping cart" [ref=f1e260] [cursor=pointer]:
              - /url: /cart
          - listitem [ref=f1e261]:
            - link "Wishlist" [ref=f1e262] [cursor=pointer]:
              - /url: /wishlist
      - generic [ref=f1e263]:
        - heading "Follow us" [level=3] [ref=f1e264]
        - list [ref=f1e265]:
          - listitem [ref=f1e266]:
            - link "Facebook" [ref=f1e267] [cursor=pointer]:
              - /url: http://www.facebook.com/nopCommerce
          - listitem [ref=f1e268]:
            - link "Twitter" [ref=f1e269] [cursor=pointer]:
              - /url: https://twitter.com/nopCommerce
          - listitem [ref=f1e270]:
            - link "RSS" [ref=f1e271] [cursor=pointer]:
              - /url: /news/rss/1
          - listitem [ref=f1e272]:
            - link "YouTube" [ref=f1e273] [cursor=pointer]:
              - /url: http://www.youtube.com/user/nopCommerce
          - listitem [ref=f1e274]:
            - link "Google+" [ref=f1e275] [cursor=pointer]:
              - /url: https://plus.google.com/+nopcommerce
    - generic [ref=f1e276]:
      - text: Powered by
      - link "nopCommerce" [ref=f1e277] [cursor=pointer]:
        - /url: http://www.nopcommerce.com/
    - generic [ref=f1e278]: Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.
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
  14 |         await this.addToCartButton.click();
> 15 |         await this.shoppingCartLink.click();
     |                                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  16 |     }
  17 | 
  18 |     async proceedToCheckout() {
  19 |         await this.termsOfService.check();
  20 |         await this.checkoutButton.click();
  21 |     }
  22 | };
```