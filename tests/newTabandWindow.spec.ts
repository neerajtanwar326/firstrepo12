import {test,expect} from "@playwright/test"


//new tab

test("new Tab",async({browser})=>{
let context = await browser.newContext();
let parentpage = await context.newPage();
await parentpage.goto("https://testautomationpractice.blogspot.com/");

let [childtab] = await Promise.all([
    context.waitForEvent('page'),
    parentpage.locator("//button[text()='New Tab']").click(),
])
  await expect(childtab).toHaveURL("https://www.pavantestingtools.com/");
  console.log(await childtab.url());
  console.log(await childtab.title());
  
})

test("new tab1",async({browser})=>{
let context = await browser.newContext();
let parentpage = await context.newPage();
await parentpage.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1");

let [childtab1] = await Promise.all([
    context.waitForEvent('page'),
    parentpage.locator("//button[text()='view more']").click(),
])
 let text  =await childtab1.locator("//h1[text()='Luxury Watch']").textContent();
 console.log(text);
 await expect(childtab1.locator("//h1[text()='Luxury Watch']")).toHaveText("Luxury Watch")
 
});


//new window
// we have to use popup here for new window
test("new window",async({browser})=>{
let context = await browser.newContext();
let parentpage = await context.newPage();
await parentpage.goto("https://demoapps.qspiders.com/ui/browser?sublist=0");

let [childwindow] = await Promise.all([
    parentpage.waitForEvent('popup'),
     parentpage.locator("//button[text()='view more']").first().click(),
])

await expect(childwindow).toHaveURL("https://demoapps.qspiders.com/ui/browser/product/1");

});

//practice case
test("ptc",async({browser})=>{
    let context  = await browser.newContext();
    let parentpage = await context.newPage();

await parentpage.goto("https://www.flipkart.com/");
await parentpage.locator("(//input[@placeholder='Search for Products, Brands and More'])[1]").fill("dress");
await parentpage.locator("(//input[@placeholder='Search for Products, Brands and More'])[1]").press("Enter");


let [childtb] = await Promise.all([
    context.waitForEvent('page'),
    parentpage.locator("//a[text()='Women Fit and Flare Pink, Green Midi/Calf Length Dress']").click(),

]);

await childtb.locator("//div[text()='XL']").click();
 
});

//multiple windows

// test.only("mulwindow",async({browser})=>{
//     let context = await browser.newContext();
//     let parentpage  = await context.newPage();
//     await parentpage.goto("https://www.shoppersstack.com/products_page/70");
//     let [childwindows] = await Promise.all([
//         parentpage.waitForEvent('popup'),
//         parentpage.locator("#compare").click()
//     ]);
//     await parentpage.waitForTimeout(3000);
//     let allwindows = context.pages();
//     console.log(allwindows.length);
//     console.log(allwindows[0].url());
//     console.log(allwindows[1].url());
//     console.log(allwindows[2].url());
//     console.log(allwindows[4].url());
    
//     // we can use index in place of loops to get the title or url from windows

// for (const pw of allwindows){
//     const title = await pw.title();
//     if(title.includes("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!")){
//         await pw.setViewportSize({width:1370,height:800});
//        let searchfield = await pw.locator("(//input[@placeholder='Search for Products, Brands and More'])[1]")
//        await searchfield.fill("iphone");
//        await expect(searchfield).toHaveValue("iphone");
//     }
//     }


// })

// test("mutiplewindow",async({browser})=>{
//    let context=await browser.newContext()
//    let parentpage=await context.newPage()
// await parentpage.goto("https://www.shoppersstack.com/products_page/70",{waitUntil:'load',timeout:60000})
// let [childwindows]=await Promise.all([
//      parentpage.waitForEvent('popup'),
//     parentpage.locator("#compare").click()
// ])
// await parentpage.waitForTimeout(2000)
// let allwindow=context.pages()
// console.log(allwindow.length)
// console.log(allwindow[0].url())
// console.log(allwindow[1].url())
// console.log(allwindow[2].url())
// console.log(allwindow[3].url())

// for(const pw of allwindow){
//    const title=await pw.title()
//    if(title.includes("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!")){
//       await pw.setViewportSize({width:1366,height:768})
//      let serachfield= pw.locator("[placeholder='Search for Products, Brands and More']").first()
//      await serachfield.fill("iphone")
//      await expect(serachfield).toHaveValue("iphone")
//    }
// }
// })

//pc
test.only("mulw",async({browser})=>{
   let context = await browser.newContext();
   let page = await context.newPage();
   await page.goto("https://testautomationpractice.blogspot.com/");
  
   let [childwindows] = await Promise.all([
      page.waitForEvent('popup'),
      page.locator("#PopUp").click(),
   ])

   await page.waitForTimeout(3000);
   let allwindows = context.pages();
   console.log(allwindows.length);
   console.log(allwindows[0].url());
   console.log(allwindows[1].url());
   console.log(allwindows[2].url());

   for(const pw of allwindows){
    const url = await pw.url();
    if(url.includes("https://www.selenium.dev/")){
    await pw.locator("//a[@class='selenium-button selenium-green-on-white text-uppercase fw-bold']").click();
        await expect(pw).toHaveURL("https://www.selenium.dev/documentation/webdriver/getting_started/");
        console.log(await pw.url()); 
       
    }
   }
});