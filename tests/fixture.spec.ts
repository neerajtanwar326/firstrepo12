import {test} from "@playwright/test"

//page fixture

test("Fixture",async({page})=>{
await page.goto("https://sauce-demo.myshopify.com/")
await page.waitForTimeout(2000);
await page.goto("https://www.cars24.com/")
await page.waitForTimeout(2000);

})

//browser fixture

test("browser fix",async({browser})=>{
    let context1 =await browser.newContext()
    let page1 =await context1.newPage()
    page1.goto("https://www.cars24.com/")
    await page1.waitForTimeout(3000)

    let context2 =await browser.newContext()
    let page2 =await context2.newPage()
    page2.goto("https://www.instagram.com/")
    await page2.waitForTimeout(5000);
})

//context fixture

test("context",async({context})=>{
    let page1 =await context.newPage()
    await page1.goto("https://www.flipkart.com/")

    let page2 =await context.newPage()
    await page2.goto("https://www.ajio.com/")
    await page2.waitForTimeout(3000);
})

//browsername fixture
test("context",async({context,browserName})=>{
    console.log(browserName);
    
    let page1 =await context.newPage()
    await page1.goto("https://www.flipkart.com/")

    let page2 =await context.newPage()
    await page2.goto("https://www.ajio.com/")
    await page2.waitForTimeout(3000);
})

