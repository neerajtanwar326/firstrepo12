import {test,expect} from "@playwright/test"

test.fail("verify title of app",async({page})=>{
await page.goto("https://www.instagramcom/")
await expect(page).toHaveTitle("Instagram")
let titleofpage:string = await page.title();
console.log(titleofpage);
});

test("verify url",async({page})=>{
    test.slow();
    await page.goto("https://www.instagram.com/?hl=en")
    await expect(page).toHaveURL("https://www.instagram.com/?hl=en");
    let url =await page.url();
    console.log(url);
    
});
 