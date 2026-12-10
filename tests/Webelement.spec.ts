import {Locator, test} from "@playwright/test"

//fill()
test("fill",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("input#small-searchterms").fill("mobiles");
    await page.waitForTimeout(3000);
    await page.locator("input#small-searchterms").fill("hello");
    await page.waitForTimeout(3000);
});

//type()
test("type",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("input#small-searchterms").type("mobiles");
    await page.waitForTimeout(3000);
    await page.locator("input#small-searchterms").type("hello");
    await page.waitForTimeout(3000);
});

//click and clear()
test("clear and click",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("input#small-searchterms").type("mobiles");
    await page.waitForTimeout(2000);
    await page.locator("input#small-searchterms").clear();
    await page.waitForTimeout(2000);
    await page.locator("input#small-searchterms").fill("hello");
    await page.click(".button-1.search-box-button");
});

//innertext()
test("innertext",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
  let text = await page.locator("//h2[@class='product-title']/..//a[text()='$25 Virtual Gift Card']").innerText();
  console.log(text);

  //retrieve innertex by targetig multiple elements of having common class 
  let alltext :Locator = page.locator(".product-title");
//   console.log(await alltext.nth(2).innerText());

//targeting all elements using loop
let count = await alltext.count();
for(let i=0;i<count;i++)
{
    console.log(await alltext.nth(i).innerText());   
} 
});

//textContent()
test("textcontent",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
  let text = await page.locator("//h2[@class='product-title']/..//a[text()='$25 Virtual Gift Card']").innerText();
  console.log(text);

  let alltext :Locator = page.locator(".product-title");
//   console.log(await alltext.nth(2).textcontent());

let count = await alltext.count();
for(let i=0;i<count;i++)
{
    console.log(await alltext.nth(i).textContent());   
}
});

//allInnerTexts
test("allinnertext",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let textfield:string[]=await page.locator(".product-title").allInnerTexts();
    console.log(textfield);  
})

//allTextContents
test("alltextcontent",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let textfield1:string[]=await page.locator(".product-title").allTextContents();
    console.log(textfield1);
});

//inputValue()
test("inputvalue",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let text1 =await page.locator("input#small-searchterms");
    await text1.fill("hello");
    console.log(await text1.inputValue());  
});

//directly using click with target element
test("web",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.click(".ico-register");
  await page.waitForTimeout(3000);
});

//getAttribute()
test("getAttribute",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
     let text1 =await page.locator("input#small-searchterms");
    console.log(await text1.getAttribute("type"));
    console.log(await text1.getAttribute("class"));
    console.log(await text1.getAttribute("id"));
    
});

//all()
test("all",async({page})=>{
     await page.goto("https://demowebshop.tricentis.com/");
     let textfield2:Locator[]=await page.locator(".product-title").all();
     for(let a of textfield2){
        console.log(await a.innerText());
        
     }
});

//test case practice

test("test1",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/");
  let x= await page.locator("//a");
  let c = await x.count();
  for(let i =0;i<c; i++){
    console.log(await x.nth(i).innerText());  
  }
});


test("test2",async({page})=>{
  await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com");
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();

 let text = await page.locator(".btn_inventory");
 let count = await text.count();
 for (let i=0;i<count;i++){
  console.log(await text.nth(i).click());
 };
 await page.waitForTimeout(5000);
});


test("3",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let text3 = await page.locator("(//h2[@class='product-title'])[position()>4]");
  let text4  = await text3.count();
  for(let i=0;i<text4;i++){
    console.log(await text3.nth(i).innerText());  
  }
});

//isVisible()
test("isVisible",async({page})=>{
    await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com")
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    let img = await page.locator("[alt='Sauce Labs Backpack']")
    await page.waitForTimeout(3000);
    console.log(await img.isVisible());
    
});

//isEnabled()
test("isEnbaled",async({page})=>{
    await page.goto("https://www.instagram.com/?hl=en");
    await page.locator("[name='email']").fill("neeraj");
    await page.locator("[type='password']").fill("123");  
    let btn = await page.locator("[aria-label='Log In']")
    console.log(await btn.isEnabled());
    
})

//isDisabled()
test.only("isdisabled",async({page})=>{
    await page.goto("https://www.instagram.com/?hl=en");
    await page.locator("[name='email']").fill("neeraj");
    await page.locator("[type='password']").fill("123");
    let btn = await page.locator("[aria-label='Log In']")
    console.log(await btn.isDisabled());
    
});

test("isEditable",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
   let t = await page.locator("[id='small-searchterms']");
   console.log(await t.isEditable());
   
});

test("check and uncheck",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    //radio
    await page.locator("[id='male']").check();
    //checkboxes
    await page.locator("[id='sunday']").check();
    await page.locator("[id='monday']").check();
    await page.waitForTimeout(3000);
});

test("isChecked",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  let x =await page.locator("#male");
  console.log(await x.isChecked());
  await page.locator("#male").check();
  console.log(await page.locator("#male").isChecked());
})

test("waitfor",async({page})=>{
    await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com")
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    let img = await page.locator("[alt='Sauce Labs Backpack']")
    await page.locator("[alt='Sauce Labs Backpack']").waitFor({state:"visible",timeout:1000});
    console.log(img.isVisible());
    
    });


