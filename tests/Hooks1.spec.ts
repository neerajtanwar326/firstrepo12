import {test,expect} from "@playwright/test"


test("swaglabs-endtoend-test",async({page})=>{
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await page.locator("#add-to-cart-sauce-labs-backpack").click();
    await page.locator(".shopping_cart_link").click();
    await page.locator("#checkout").click();
    await page.waitForLoadState('load');
    await page.locator("#first-name").fill("neeraj");
    await page.locator("#last-name").fill("tanwar");
    await page.locator("#postal-code").fill("455001");
    await page.locator("#continue").click();
    await page.locator("#finish").click();
    await expect(page.locator(".complete-header")).toContainText("Thank you for your order!");
    await page.locator("#back-to-products").click();
})

test.only("lowestproduct",async({page})=>{
   let d= await page.locator(".product_sort_container");
   await d.selectOption({label:'Price (low to high)'});
   await page.locator(".inventory_list").first().click();
})

test.beforeEach(async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
})

test.afterEach(async({page})=>{
    await page.locator("#react-burger-menu-btn").click();
    await page.locator("#logout_sidebar_link").click();
})