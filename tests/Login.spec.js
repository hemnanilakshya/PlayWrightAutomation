import {test , expect} from '@playwright/test';

test('basic test revison',async({browser})=>{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("https://www.saucedemo.com/");
await expect(page).toHaveTitle('Swag Labs');
const username=page.locator("#user-name");
await username.fill("standard_user");
const password =page.locator("#password");
await password.fill("secret_sauce");
const loginClick=page.locator("[value='Login']");
await loginClick.click();
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
await page.locator("#add-to-cart-sauce-labs-backpack").click();
await page.locator("#add-to-cart-sauce-labs-bolt-t-shirt").click();
const badge= page.locator(".shopping_cart_badge");
await expect(badge).toHaveText("2");
await badge.click();
await expect (page).toHaveURL("https://www.saucedemo.com/cart.html");
// Locate all product names in the cart
const productsInCart = page.locator(".inventory_item_name");

// Verify first product
await expect(productsInCart.nth(0)).toHaveText("Sauce Labs Backpack");

// Verify second product
await expect(productsInCart.nth(1)).toHaveText("Sauce Labs Bolt T-Shirt");

const checkout = page.locator("#checkout");
await checkout.click();

await expect (page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
const firstname=page.locator("[placeholder='First Name']");
await firstname.fill("Lakshya");

const lastname=page.locator("[placeholder='Last Name']");
await lastname.fill("Hemnani");

const ZipPortal=page.locator("[placeholder='Zip/Postal Code']");
await ZipPortal.fill("421501");

const continueButton=page.locator("#continue").click();
await expect (page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");





await page.pause();




});