import {test} from "@playwright/test"

test("css",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");   //id
    // await page.locator("input#user-name").fill("standard_user");        //id + tagname

    await page.locator("[name='password']").fill("secret_sauce");          //atribute
    await page.locator("input[name='password']").fill("secret_sauce");     //attribute + tagname

    await page.locator(".submit-button").click();                          //class
    // await page.locator("input.submit-button").click();                  //class + tagname
    await page.waitForTimeout(3000);
});
