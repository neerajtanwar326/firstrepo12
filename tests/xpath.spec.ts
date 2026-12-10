import {test} from "@playwright/test"

test("xpathbyattribute",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator("//input[@name='username']").fill("Admin");
    await page.locator("//input[@name='password']").fill("admin123");
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(3000);
})

test("xpathbytext",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user"); 
    await page.locator("[name='password']").fill("secret_sauce");           
    await page.locator(".submit-button").click();                          
    await page.locator("//div[text()='Sauce Labs Backpack']").click();
    await page.waitForTimeout(3000);
});

test("xpathbycontains",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator("//input[contains(@placeholder,'Search Amazon.in')]").fill("iphone");
    await page.locator("//input[contains(@id,'nav-search-submit-button')]").click();
    await page.locator("//span[contains(text(),'Apple iPhone 16 128 GB')]").first().click();
    await page.waitForTimeout(3000);
});

test("xpathbymultipleattribute",async({page})=>{
    await page.goto("https://en.wikipedia.org/wiki/Main_Page");
    await page.locator("//input[@placeholder='Search Wikipedia' and @title='Search Wikipedia [alt-f]']").fill("hello");
    await page.waitForTimeout(3000);
    
});

test("xpathbysurr",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/gift-cards");
  await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']");
  await page.waitForTimeout(3000);
});

test("xpathbysurr1",async({page})=>{
  await page.goto("https://www.easemytrip.com/");
  await page.locator("//input[@placeholder='Departure']").click();
  await page.locator("//div[text()='Oct 2026']/../..//li[@id='fiv_0_25/10/2026']").click();
  await page.waitForTimeout(10000);
});

test("surr2",async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/challenging_dom?utm_source=chatgpt.com");
  await page.locator("//td[text()='Iuvaret0']/..//a[@href='#delete']").click();
  await page.waitForTimeout(4000);
});

test("surr3",async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/checkboxes");
  await page.locator("//form[@id='checkboxes']/..//input[@type='checkbox'][2]").click();
  await page.waitForTimeout(3000);
});

test("surr4",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/books?utm_source=chatgpt.com");
await page.locator("//a[text()='Computing and Internet']/../..//input[@type='button'][1]").click();
await page.waitForTimeout(5000);
});

test("surr5",async({page})=>{
      await page.goto("https://www.saucedemo.com/");
      await page.locator("//input[contains(@placeholder,'Username')]").fill("standard_user");
      await page.locator("//input[contains(@placeholder,'Password')]").fill("secret_sauce");
      await page.locator("//input[@id='login-button']").click();
      await page.locator("//div[text()='Sauce Labs Backpack']/../../..//button[@id='add-to-cart-sauce-labs-backpack']").click();
      await page.waitForTimeout(4000);
});

test("xpathby starts-with",async({page})=>{
   await page.goto("https://www.amazon.in/");
   await page.locator("//input[starts-with(@placeholder,'Search')]").fill("iphone");
    await page.locator("//input[starts-with(@id,'nav-search')]").click();
    await page.locator("//span[starts-with(text(),'iPhone 17 Pro 256 GB: 15.93 cm (6.3″)')][1]").first().click();
    await page.waitForTimeout(3000);
});

test("xpathbyindex",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  // await page.locator("(//input[@value='Add to cart'])[4]").click();
  // await page.waitForTimeout(3000);
  // await page.locator("(//input[@value='Add to cart'])[last()]").click();
  // await page.waitForTimeout(3000);
  await page.locator("(//input[@value='Add to cart'])[position()=3]").click();
  await page.waitForTimeout(3000);
});

test("xpathbynormalize-spaces",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator("(//a[normalize-space(text())='Books'])[1]").click();
  await page.waitForTimeout(4000);
});

test.only("xpathbyaxes",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator("//input[@id='small-searchterms']").fill("laptop");
  await page.locator("//input[@id='small-searchterms']/following-sibling::input").click();
  await page.waitForTimeout(4000);
})