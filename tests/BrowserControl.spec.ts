import {chromium, test} from "@playwright/test"

test("viewport",async({page})=>{
    await page.goto("https://www.instagram.com/")
    await page.waitForTimeout(2000);
    let size = page.viewportSize();
    console.log(size);

     await page.setViewportSize({width:500,height:600})
     await page.waitForTimeout(4000);
     let titleofpage :string = await page.title();
     let u :string  = await page.url();
     console.log(titleofpage);
     console.log(u);

});

test("context cookies",async({browser})=>{
    let context = await  browser.newContext();
    let pg = await context.newPage();
    await pg.goto("https://www.instagram.com/")
    console.log(await context.cookies());
    
    let context1 = await browser.newContext();
    let pg1 = await context1.newPage();
    await pg1.goto("https://www.cars24.com/")
    console.log((await context1.cookies));
    
})

test("chromium",async()=>{
    let browser = await chromium.launch();
    let cont = await browser.newContext();
    let p = await cont.newPage();
    await p.goto("https://www.cars24.com/");

});
test("screenshot",async({page})=>{
await page.goto("https://www.cars24.com/")
// await page.screenshot({path:"screenshot/cars24.png"}) 
// this will take ss but dont create multiple ss it will replace first one next time we execute it so we can use date and time for multiple ss
let time = new Date().getTime();
await page.screenshot({path:`screenshot/cars24${time}.png`})
});