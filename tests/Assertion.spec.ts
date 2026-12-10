import { test ,expect } from "@playwright/test";

test("withoutassertion",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
let actualresult = page.url();
let expectedresult = "https://demowebshop.tricentis.com/";
if(actualresult === expectedresult){
    console.log("pass");
    
}
else{
    console.log("fail");
    
}
});


test("autoRetryingAssert",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    //toHaveURL
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

    //toHaveTitle
    await expect(page).toHaveTitle("Demo Web Shop");

    //toBeVisible
    let logo = page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();

    //toHaveValue
    let text = await page.locator("input#small-searchterms");
    await text.fill("neeraj");
    await expect(text).toHaveValue("neeraj");

//toHaveText()
 await expect (page.locator("//h2[@class='product-title']/..//a[.='$25 Virtual Gift Card']")).toHaveText("$25 Virtual Gift Card");
   
//toContainText (partial text)
await expect(page.locator("//h2[@class='product-title']/..//a[.='$25 Virtual Gift Card']")).toContainText("Virtual Gift Card");

//toHaveScreenshot
 await page.screenshot({path:"screenshot/demo.png"});  //take ss  
 await expect(page).toHaveScreenshot("demo.png"); //compares the ss 

});

//non retrying assertion -- used on values only 

test("nonRetryingAssert",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    //toBe()
    let urlofapp = page.url();
   await expect(urlofapp).toBe("https://demowebshop.tricentis.com/");

    let titleofapp = page.title();
    await expect(titleofapp).toBe("Demo Web Shop");
    
    //for text
    let text = await page.locator("//h2[@class='product-title']/..//a[.='$25 Virtual Gift Card']").textContent();
    expect(text).toBe("$25 Virtual Gift Card");
    
    //toContain( for array and string)
    expect(urlofapp).toContain("demowebshop");

    //toMatch -- (// for strings) to verify using partial value or text 
    expect(urlofapp).toMatch(/demowebshop/);
     
    //toBeGreaterThan
    let count  = page.locator("//a").count();
    expect(count).toBeGreaterThan(10);
    
    //toBeTruthy
    let name =10;
    expect(name).toBeTruthy();

    //toBefalsy
    let t =0;
    expect(t).toBeFalsy();

    //toBeUndefined
    let status 
    expect(status).toBeUndefined();

});

//negative assertion
test("negativeAssertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

     //toHaveURL
    await expect(page).not.toHaveURL("https://www.saucedemo.com/?utm_source=chatgpt.com");

    //toHaveTitle
    await expect(page).not.toHaveTitle("instagram");

    let urlofapp = page.url();
     expect(urlofapp).not.toContain("insta");
     
      expect(urlofapp).toMatch(/facebook/);

})

test("softAssertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    await expect.soft(page).toHaveURL("https://www.saucedemo.com/?utm_source=chatgpt.com");
    
    await expect.soft(page).toHaveTitle("instagram");
    
    
    let urlofapp = page.url();
    expect.soft(urlofapp).toContain("insta");
    
    expect.soft(urlofapp).toMatch(/facebook/);

});

test("case1",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();
  let urlofapp = page.url();
  expect(urlofapp).toContain("inventory");
  await page.locator("#add-to-cart-sauce-labs-backpack").click();
  await page.locator(".shopping_cart_link").click();
  let urlofapp1 = page.url(); 
  expect(urlofapp1).toContain("cart");
  await page.locator("#checkout").click();
  let urlofapp2 = page.url();
  expect(urlofapp2).toContain("checkout");
});

//custom message

test.only("custom message",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await expect.soft(page,'url not matching').toHaveURL("https://www.saucedemo.com/");

    await expect.soft(page,"title not matching").toHaveTitle("Instagram");

   let t= await page.getByRole("link",{name:"Register"}).textContent();
    expect.soft(t,'text not matching').toBe("Books");  
});