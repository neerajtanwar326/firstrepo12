import {test,expect} from "@playwright/test"

test("screenshotmanual",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let timestamp = Date.now();

    //to take full snapshot
    await page.screenshot({path:'screenshot/webshop'+timestamp+'.png',fullPage:true})

    let logo = page.getByAltText("Tricentis Demo Web Shop");
    await logo.screenshot({path:'screenshot/logo'+timestamp+'.png'})
    
})

test.only("screenshotbyconfig",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})