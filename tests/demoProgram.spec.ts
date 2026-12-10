import {test,expect, chromium ,Locator} from "@playwright/test"
import path from "path"
import fs from "fs"
import mdata from "../testdata/multipledata.json"
import excel from "exceljs"
import Reg from "../pages/loginPage"
import data from "../testdata/register.json"

 
// test("viewport",async({page})=>{
//     await page.goto("https://www.wwe.com/");
//     let d = await page.viewportSize();
//     console.log(d);
    
//      await page.setViewportSize({width:800,height:700});
//     await page.waitForTimeout(5000);
    
// });
// test("Title",async({page})=>{
// await page.goto("https://www.wwe.com/")
// await expect(page).toHaveURL("https://www.wwe.com/");
// let t = new Date().getTime();
// await page.screenshot({path:'screenshot/wwe${t}.png'});

// // await page.screenshot({path:"screenhot/wwe.png"});
// });
// test.fixme("ig",async({page})=>{
// await page.goto("https://www.instagram.com/");
// await expect(page).toHaveTitle("Instagram");
// let title = await page.title();
// console.log(title);
// });

// test("slow",async({page})=>{
//     // test.slow();
//     test.setTimeout(60000);
//     console.log(test.info().timeout);
    
//     await page.goto("https://www.wwe.com/");

// })

// await expect(page).toHaveURL("https://www.instagram.com/");
// let url = await page.url();
// console.log(url);
// });
 

// test("page",async({page})=>{
// await page.goto("https://www.wwe.com/")
// await page.waitForTimeout(3000);

// await page.goto("https://www.instagram.com/")
// await page.waitForTimeout(5000);


// })
// test("browser",async({browser})=>{
//     let context1 = await browser.newContext();
//     let page = await context1.newPage();
//     await page.goto("https://www.wwe.com/");
//     let c = await context1.cookies();
//     console.log(c); 
//     await page.waitForTimeout(8000);


//     let context2 = await browser.newContext();
//     let page2 = await context2.newPage();
//     await page.goto("https://www.instagram.com/");
//     await page.waitForTimeout(5000);

//  });

// test("browser",async({browser})=>{
//     let cont = await browser.newContext();
//     let pg = await cont.newPage();
//     await pg.goto("https://www.wwe.com/")
//     await pg.waitForTimeout(3000);

//     let cont1 =await browser.newContext();
//     let pg1 =await cont1.newPage();
//     await pg1.goto("https://www.instagram.com/")
//     await pg1.waitForTimeout(5000);

// })

// test("context",async({context,browserName})=>{
//     console.log(browserName)
// let pg = await context.newPage();
// await pg.goto("https://www.instagram.com/");
// await pg.waitForTimeout(4000);
// });
// test("cont1",async({context})=>{
// let pg1 = await context.newPage();
// await pg1.goto("https://demowebshop.tricentis.com/");
// await pg1.waitForTimeout(7000);
// });

// test("context",async({context,browserName})=>{
//     console.log(browserName);
    
//     let pg1 = await context.newPage();
//     await pg1.goto("https://www.instagram.com/");
//     await pg1.waitForTimeout(3000);

//     let pg2 =await context.newPage();
//     await pg2.goto("https://www.wwe.com");
//     await pg2.waitForTimeout(4000);
// });

// test("launch",async({})=>{
//     let b = await chromium.launch();
//     let c= await b.newContext();
//     let p= await c.newPage();
//     await p.goto("https://www.instagram.com/?hl=en");

// });


// import {test} from "@playwright/test"
// test("test1",()=>{
//     console.log("test 1 executed"); 
// });
// test.skip("test2",()=>{
// console.log("skip this ");
// })
// // test.only("only",()=>{
// //     console.log("only this"); 
// // })
// test.fail("failed",async({page})=>{
//     await page.goto("https://www.instagramcom/")
//     await page.waitForTimeout(2000);
// });
// test.fixme("fixme",async({page})=>{
//  await page.goto("https://www.instagram.com/");
// });
// test("slow",async({page})=>{
//  test.slow();
//  console.log(test.info().timeout);
//  await page.goto("https://www.instagram.com/")
// });
// test("timeout",async({page})=>{
//     test.setTimeout(50000);
//     console.log(test.info().timeout);
//     await page.goto("https://www.flipkart.com/")
// });
// test.describe("login",()=>{

//     test("valid login",()=>{
//         console.log("success");
//     })
//     test("invalid login",()=>{
//         console.log("failed");
//     });
// })
// test("viewport",async({page})=>{
//     await page.goto("https://www.instagram.com/")
//     await page.waitForTimeout(2000);
//     let z =page.viewportSize()
//     console.log(z);
    
//     await page.setViewportSize({width:700,height:500});
//     await page.waitForTimeout(3000);
// })

// test("title",async({page})=>{
//     await page.goto("https://www.instagram.com/")
//     await expect(page).toHaveTitle("Instagram");
//     let t = await page.title();
//     console.log(t);
    
//     await expect(page).toHaveURL("https://www.instagram.com/")
//     let u =await page.url();
//     console.log(u);  
// })
// test("browser",async({browser})=>{
//     let c = await browser.newContext();
//     let p = await c.newPage();
//     await p.goto("https://www.instagram.com/");
//     await p.waitForTimeout(3000);

//     let c1 = await browser.newContext();
//     let p1 = await c1.newPage();
//     await p1.goto("https://www.cars24.com/")
//     await p1.waitForTimeout(4000);
// })
// test("context",async({context})=>{
//     let pg = await context.newPage();
//     await pg.goto("https://www.cars24.com/");
//     await pg.waitForTimeout(3000);

//     let pg1 = await context.newPage();
//     await pg1.goto("https://www.instagram.com");
//     await pg1.waitForTimeout(4000);
    
// })

// test("setviewport",async({page})=>{
// await page.goto("https://www.instagram.com")
// console.log(page.viewportSize());
// await page.setViewportSize({width:700,height:500});
// await page.waitForTimeout(3000);
// let t = await page.title();
// let u = await page.url();
// console.log(t);
// console.log(u);
// })
// test("cookies",async({browser})=>{
// let c = await browser.newContext();
// let p = await c.newPage();
// await p.goto("https://www.cars24.com/")
// console.log(await c.cookies());

// let c1 = await browser.newContext();
// let p1 = await c1.newPage();
// await p1.goto("https://www.instagram.com");
// console.log(await c1.cookies());
// })
// test("chromium",async({})=>{
// let b = await chromium.launch();
// let c = await b.newContext();
// let p = await c.newPage();
// await p.goto("https://www.instagram.com");
// await p.waitForTimeout(4000);
// })
// test("ss",async({page})=>{
//     await page.goto("https://www.wwe.com/");
//     // await page.screenshot({path:"screenshot/ig.png"})
//     let t = new Date().getTime();
//     await page.screenshot({path:`screenshot/wwe${t}.png`})
// })
//
// test("getByAltText",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     let logo:Locator =page.getByAltText("Tricentis Demo Web Shop",{exact:true});
//     await expect(logo).toBeVisible();
// })
// test("cars24",async({page})=>{
//     await page.goto("https://www.cars24.com/");
//     let l:Locator=page.getByAltText("org-logo",{exact:true});
//     await expect(l).toBeVisible();
// })
// test("getBYText",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     let t :Locator=page.getByText("Welcome to our store");
//     await expect(t).toBeVisible();
// });
// test("Cars24",async({page})=>{
//     test.setTimeout(10000);
//  await page.goto("https://www.qapractice.com/");
//  let x:Locator = page.getByText("The Ultimate Automation Playground");
//  await expect(x).toBeVisible();
// })
// test("alttext",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     let l:Locator =page.getByAltText("Tricentis Demo Web Shop",{exact:true});
//     await expect(l).toBeVisible();
// })
// test("text",async({page})=>{
// await page.goto("https://demowebshop.tricentis.com/");
// let t:Locator =page.getByText("Featured products");
// await expect(t).toBeVisible();
// })

// test("role",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     await page.getByRole("link",{name:"Register"}).click();
//     await page.getByRole("radio",{name:"Male",exact:true}).click();
//     await page.getByRole("textbox",{name:"First name:"}).fill("Neeraj");
//     await page.getByRole("textbox",{name:"Last name:"}).fill("Tanwar");
//     await page.getByRole("textbox",{name:"Email:"}).fill("neeraj58tanwar@gmail.com");
//     await page.getByRole("textbox",{name:"Password:",exact:true}).fill("Neeraj@1997");
//     await page.getByRole("textbox",{name:"Confirm password:"}).fill("Neeraj@1997");
//     await page.getByRole("button",{name:"Register"}).click();
//     await page.waitForTimeout(4000);
//  });

//  test("skillio",async({page})=>{
//     await page.goto("https://helloskillio.com/automation-practice/");
//     await page.getByRole("textbox",{name:"Full Name"}).fill("Neeraj Tanwar");
//     await page.getByRole("textbox",{name:"Email",exact:true}).fill("neeraj58tanwar@gmail.com");
//     await page.getByRole("textbox",{name:"Password",exact:true}).first().fill("Neeraj@1997");
//     await page.getByRole("spinbutton",{name:"Age"}).fill("27");
//     await page.getByRole("textbox",{name:"Comments"}).fill("no comments");
// //     await page.getByRole("button",{name:"Submit Form"}).click();
// //     await page.waitForTimeout(6000);

// // });

// test("demo",async({page})=>{
//     await page.goto("https://demoqa.com/text-box");
//     await page.getByRole("textbox",{name:"Full Name"}).fill("Neeraj Tanwar");
//     await page.getByRole("textbox",{name:"name@example.com"}).fill("neeraj58@gmail.com");
//     await page.getByRole("textbox",{name:"Current Address",exact:true}).fill("1,Radhaganj,Dewas");
//     await page.getByRole("textbox",{name:"Permanent Address",exact:true}).fill("Dewas");
//     await page.getByRole("button",{name:"Submit"}).click();
//     await page.waitForTimeout(5000);
// })
// test("AltText",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     let logo :Locator =await page.getByAltText("Tricentis Demo Web Shop");
//     await expect(logo).toBeVisible();
// });
// test("Text",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     let demo :Locator=await page.getByText("Popular tags");
//     await expect(demo).toBeVisible();
// });
// test("role",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     await page.getByRole("link",{name:"Register"}).click();
//     await page.getByRole("radio",{name:"Male",exact:true}).click();
//     await page.getByRole("textbox",{name:"First name:"}).fill("Neeraj");
//     await page.getByRole("textbox",{name:"Last name:"}).fill("Tanwar");
//     await page.getByRole("textbox",{name: "Email:",exact:true}).fill("neeraj58tanwar@gmail.com");
//     await page.getByRole("textbox",{name: "Password:",exact:true}).fill("neeraj@1997");
//     await page.getByRole("textbox",{name:"Confirm password:"}).fill("neeraj@1997");
//     await page.getByRole("button",{name:"Register"}).click();
// });

// test("Byrole",async({page})=>{
//   await page.goto("https://demoqa.com/text-box?utm_source=chatgpt.com");
//   await page.getByRole("textbox",{name:"Full Name"}).fill("Neeraj Tanwar");
//   await page.getByRole("textbox",{name:"name@example.com",exact:true}).fill("neeraj@gmail.com");
//   await page.getByRole("textbox",{name:"Current Address",exact:true}).fill("radhaganj");
//   await page.getByRole("textbox",{name:"Permanent Address",exact:true}).fill("dewas");
//   await page.getByRole("button",{name:"Submit"}).click();
//   await page.waitForTimeout(60000);
//   });

//locators
// test("Alttext",async({page})=>{
//   await page.goto("https://demowebshop.tricentis.com/");
//   let logo:Locator =await page.getByAltText("Tricentis Demo Web Shop");
//   await expect(logo).toBeVisible();
// })
// test("Text",async({page})=>{
//   await page.goto("https://www.saucedemo.com/");
//   let p:Locator=await page.getByText("Swag Labs");
//  await expect(p).toBeVisible();
// });
// test("Role",async({page})=>{
//   await page.goto("https://www.saucedemo.com/");
//   await page.getByRole("textbox",{name:"Username"}).fill("standard_user");
//   await page.getByRole("textbox",{name:"Password"}).fill("secret_sauce");
//   await page.getByRole("button",{name:"Login"}).click();
//   await page.waitForTimeout(3000);
// });
// test("label",async({page})=>{
//   await page.goto("https://demowebshop.tricentis.com/login");
//   await page.getByRole("link",{name:"Log in"}).click();
//   await page.getByLabel("Email:").fill("neeraj@gmail.com");
//   await page.getByLabel("Password:").fill("neeraj@1997");
//   await page.waitForTimeout(3000);
// });
// test("placeholder",async({page})=>{
//   await page.goto("https://www.amazon.in/");
//   await page.getByPlaceholder("Search Amazon.in").fill("mobiles under 40000");
//   await page.waitForTimeout(4000);
// });
// test("title",async({page})=>{
//   await page.goto("https://demowebshop.tricentis.com/");
//   await page.getByTitle("Show details for Build your own computer").first().click();
//   await page.waitForTimeout(3000);
// });
// test("testid",async({page})=>{
//   await page.goto("https://www.saucedemo.com/");
//   await page.getByTestId("username").fill("standard_user");
//   await page.waitForTimeout(3000);
// });
// //locator
// test("id",async({page})=>{
//   await page.goto("https://www.saucedemo.com/");
//   // await page.locator("#user-name").fill("standard_user");
//   // await page.locator("input#user-name").fill("standard_user");
//   // await page.waitForTimeout(3000);

//   // await page.locator(".submit-button").click();
//   // await page.locator("input.submit-button").click();
//   //  await page.waitForTimeout(3000);

//   // await page.locator("[name='password']").fill("secret_sauce");
//   await page.locator("input[name='password']").fill("secret_sauce");
//   await page.waitForTimeout(3000);
// });

// test("xpath",async({page})=>{
//   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//   await page.locator("//input[@name='username']").fill("Admin");
//   await page.locator("//input[@type='password']").fill("admin123");
//   await page.locator("//button[@type='submit']").click();
//   await page.waitForTimeout(3000);
// });

// test("bytext",async({page})=>{
//   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//   await page.locator("//h5[text()='Login']");
//   await page.waitForTimeout(3000);
// });

// test("xpathcontains",async({page})=>{
//   await page.goto("https://www.amazon.in/");
//   await page.locator("//input[contains(@type,'text')]").fill("iphones");
//   await page.locator("//input[contains(@type,'submit')]").click();
//   await page.locator("//span[contains(text(),'Apple iPhone 16 128 GB')]").first().click();
//   await page.waitForTimeout(5000);
// });

// test("multiple",async({page})=>{
// await page.goto("https://en.wikipedia.org/wiki/Main_Page");
// await page.locator("//input[@placeholder='Search Wikipedia' and @title='Search Wikipedia [alt-f]']").fill("hello");
// await page.keyboard.press("Enter");
// await page.waitForTimeout(5000);

// });

// //demo
// test("youtube",async({page})=>{
//   await page.goto("https://www.youtube.com/");
//   await page.locator("//input[@name='search_query']").fill("Aaya sher");
//   // await page.keyboard.press("Enter");
//   await page.locator("//button[@class='ytSearchboxComponentSearchButton']").click();
//   await page.locator("//title['@(2547) Aaya Sher - Lyrical | The Paradise | Nani | Anirudh Ravichander | Srikanth Odela - YouTube']").click();
//   await page.waitForTimeout(3000);
// });

// test("xpathbysurr",async({page})=>{
//   await page.goto("https://demowebshop.tricentis.com/gift-cards");
//   await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']");
//   await page.waitForTimeout(3000);
// })

test.fail("demo",async({page})=>{
  await page.goto("https://www.instagramcom/?hl=en");
  await expect(page).toHaveTitle("Instagram");
  await expect(page).toHaveURL("https://www.instagram.com/?hl=en");
  let t = await page.url();
  let u = await page.title();
});

test.skip("browser",async({browser})=>{
  let c = await browser.newContext();
  let p =await c.newPage();
  await p.goto("https://www.flipkart.com/");
  await p.waitForTimeout(3000);
});

test.fixme("context",async({context,browserName})=>{
  console.log(browserName);
  let pg = await context.newPage();
  await pg.goto("https://demowebshop.tricentis.com");
  await pg.waitForTimeout(2000);
}); 

test("slow",async({page})=>{
  test.slow();
  console.log(test.info().timeout);
  await page.goto("https://demowebshop.tricentis.com");
  await page.waitForTimeout(2000);
}); 
test("timeout",async({page})=>{
  test.setTimeout(60000);
  await page.goto("https://www.flipkart.com/");
});
test.describe("login",()=>{
 test("valid",async({page})=>{
  console.log("valid");
 });
 test("invalid",async({page})=>{
  console.log("invalid");
 });
});

test("setview",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.setViewportSize({width:600,height:500});
  await page.waitForTimeout(4000);
});
test("view",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
let v = await page.viewportSize();
console.log(v);
});
test("demo1",async({page})=>{
  await page.goto("https://www.instagram.com/?hl=en");
  await expect(page).toHaveTitle("Instagram");
  let t = await page.title();
  console.log(t);
  
  await expect(page).toHaveURL("https://www.instagram.com/?hl=en");
  let u  = await page.url();
  console.log(u);
});
test("cookies",async({context})=>{
  let p = await context.newPage();
  await p.goto("https://www.instagram.com/?hl=en");
  let c = await context.cookies();
  console.log(c);
});
test("browserlaunch",async({})=>{
  let b = await chromium.launch();
  let c  = await b.newContext();
  let p = await c.newPage();
  await p.goto("https://www.instagram.com/?hl=en");
});
test("context1",async({browser})=>{
  let c = await browser.newContext();
  let p1 = await c.newPage();
  await p1.goto("https://www.instagram.com/?hl=en");
  await p1.waitForTimeout(5000);
});
  test("context2",async({browser})=>{
  let c1 = await browser.newContext();
  let p2 = await c1.newPage();
  await p2.goto("https://www.saucedemo.com/");
  await p2.waitForTimeout(7000);
});

test("page",async({context})=>{
  test.setTimeout(70000);
  let p = await context.newPage();
  await p.goto("https://www.saucedemo.com/");
  await p.waitForTimeout(4000);
});
  
  test("page1",async({context})=>{
  let p1 = await context.newPage();
  await p1.goto("https://www.instagram.com/?hl=en");
  await p1.waitForTimeout(8000);
  });
  
   test("page2",async({context})=>{
  let p2 = await context.newPage();
  await p2.goto("https://www.flipkart.com/");
  await p2.waitForTimeout(6000);
});
test("ss",async({page})=>{
  await page.goto("https://www.flipkart.com");
  let t = new Date().getTime();
  await page.screenshot({path:'screenshot/fk${t}.png'});
});

//locators 

test("alttext",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
 let t:Locator= await page.getByAltText("Tricentis Demo Web Shop",{exact:true});
  await expect(t).toBeVisible();
});

test("text",async({page})=>{
  await page.goto("https://www.flipkart.com/");
  let p:Locator= await page.getByText("Ace brands");
  await expect(p).toBeVisible();
});

test("getbyrole",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.getByRole("link",{name:"Register"}).click();
  await page.getByRole("radio",{name:"Male",exact:true}).click();
  await page.getByRole("textbox",{name:"First name:",exact:true}).fill("Neeraj");
  await page.getByRole("textbox",{name:"Last name:",exact:true}).fill("Tanwar");
  await page.getByRole("textbox",{name:"Email:",exact:true}).fill("neeraj@gmail.com");
  await page.getByRole("textbox",{name:"Password:",exact:true}).fill("Neeraj@1997");
  await page.getByRole("textbox",{name:"Confirm password:",exact:true}).fill("Neeraj@1997");
  await page.getByRole("button",{name:"Register"}).click();
  await page.waitForTimeout(5000);
});

test("label",async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/");
 await page.getByLabel("Excellent").click();
 await page.waitForTimeout(5000);
});

test("placeholder",async({page})=>{
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  await page.getByPlaceholder("Username").fill("Admin");
  await page.getByPlaceholder("Password").fill("admin123");
  await page.getByText(" Login ").first().click();
  await page.waitForTimeout(6000);
});

test("title",async({page})=>{
  await page.goto("https://www.instagram.com/?hl=en");
  await page.getByTitle("Instagram");
});

test
("testid",async({page})=>{
await page.goto("https://www.saucedemo.com/");
await page.getByTestId("username").fill("standard_user");
await page.waitForTimeout(5000);
});


//css locators
test("id",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill("standard_user");
  // await page.locator("input#user-name").fill("standard_user");
  await page.waitForTimeout(4000);
});

test("att",async({page})=>{
await page.goto("https://www.saucedemo.com/");
await page.locator("[name='user-name']").fill("standard_user");
// await page.locator("input[name='password']").fill("secret_sauce");
await page.waitForTimeout(4000);
})

test("class",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await page.locator("[name='user-name']").fill("standard_user");
  await page.locator("input[name='password']").fill("secret_sauce");
  // await page.locator(".submit-button").click();
  await page.locator("input.submit-button").click();
  await page.waitForTimeout(4000);
});

test("xpathatt",async({page})=>{
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  await page.locator("//input[@name='username']").fill("Admin");
  await page.locator("//input[@type='password']").fill("admin123");
  await page.locator("//button[@type='submit']").click();
  await page.waitForTimeout(3000);
});

test("text22",async({page})=>{
    await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com");
    await page.locator("#user-name").fill("standard_user"); 
    await page.locator("[name='password']").fill("secret_sauce");           
    await page.locator(".submit-button").click();
    await page.locator("//div[text()='Sauce Labs Backpack']").click();
    await page.waitForTimeout(3000);
});

test("contains",async({page})=>{
  await test.setTimeout(60000);
await page.goto("https://www.amazon.in/");
await page.locator("//input[contains(@placeholder,'Search')]").fill("iphone");
await page.locator("//span[contains(text(),'iPhone 16 128 GB:')]").first().click();
await page.waitForTimeout(4000);
});

test("multiple attribute",async({page})=>{
  await page.goto("https://en.wikipedia.org/wiki/Main_Page");
  await page.locator("//input[@placeholder='Search Wikipedia' and @title='Search Wikipedia [alt-f]']").fill("hello");
  await page.waitForTimeout(4000);
});

test("id44",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await page.locator("input[placeholder='Username']").fill("standard_user");
  // await page.locator("#user-name").fill("standard_user");
  // await page.locator("input#password").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("input.submit-button").click();
  await page.waitForTimeout(4000);
});

test("xpath",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await page.locator("//input[@placeholder='Username']").fill("standard_user");
  await page.locator("//input[@placeholder='Password']").fill("secret_sauce");
  await page.locator("//input[@id='login-button']").click();
  await page.waitForTimeout(5000);
});

test("text2",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  let t = await page.locator("//div[text()='Swag Labs']");
  await expect(t).toBeVisible();
});

test("cont",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator("/p[contains(text(),'Feel free to shop')]");
  await page.locator("//strong[contains(text(),'Recently viewed products')]");

});

test("image",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await page.locator("//input[contains(@placeholder,'Username')]").fill("standard_user");
  await page.locator("//input[contains(@placeholder,'Password')]").fill("secret_sauce");
});

test("surrounding",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/gift-cards");
  await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").click();
  await page.waitForTimeout(3000);
});

test("dem1",async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/checkboxes");
  await page.locator("//form[@id='checkboxes']/..//input[@type='checkbox'][2]").click();
  await page.waitForTimeout(3000);
});

test("dem4",async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/challenging_dom?utm_source=chatgpt.com");
  await page.locator("//td[text()='Iuvaret0']/..//a[@href='#delete']").click();
  await page.waitForTimeout(4000);
})

test("surr7",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await page.locator("//input[contains(@placeholder,'Username')]").fill("standard_user");
  await page.locator("//input[contains(@placeholder,'Password')]").fill("secret_sauce");
  await page.locator("//input[@id='login-button']").click();
  await page.locator("//div[text()='Sauce Labs Backpack']/../../..//button[@id='add-to-cart-sauce-labs-backpack']").click();
  await page.waitForTimeout(6000);
});

test("xpathstartswith",async({page})=>{
await page.goto("https://www.saucedemo.com/");
  await page.locator("//input[contains(@placeholder,'Username')]").fill("standard_user");
  await page.locator("//input[contains(@placeholder,'Password')]").fill("secret_sauce");
  await page.locator("//input[@id='login-button']").click();
  await page.locator("//div[starts-with(text(),'Sauce Labs Ba')]").click();
  await page.waitForTimeout(4000);
});

test("index1",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  // await page.locator("(//input[@value='Add to cart'])[3]").click();
  // await page.waitForTimeout(3000);
  // await page.locator("(//input[@value='Add to cart'])[last()]").click();
  // await page.waitForTimeout(2000);
  await page.locator("(//input[@value='Add to cart'])[position()=4]").click();
  await page.waitForTimeout(4000);
});

test("normalizespace",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator("//a[normalize-space(text())='Books']").first().click();
  await page.waitForTimeout(4000);
});

test("axes",async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/tables?utm_source=chatgpt.com");
  await page.locator("//td[text()='jdoe@hotmail.com']/following::a[text()='delete'][5]").click();
  await page.waitForTimeout(3000);
});

test("contains234",async({page})=>{
  await page.goto("https://www.amazon.in/");
  await page.locator("//a[contains(text(),'Recalls')]").click();
  await page.waitForTimeout(4000);
});

test("id33",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  // await page.locator("input#user-name").fill("standard_user");
  // await page.locator("input#password").fill("secret_sauce");
  // await page.waitForTimeout(3000);
  await page.locator("#user-name").fill("standard_user");
  await page.locator("[placeholder='Password']").fill("secret_sauce");
  await page.locator("input.submit-button").click();
  await page.waitForTimeout(3000);
});

test("all",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.getByAltText("Tricentis Demo Web Shop");
  await page.getByText("Featured products");
  await page.getByRole("link",{name:"Register",exact:true}).click();
  await page.getByRole("textbox",{name:"First name:"}).fill("Neeraj");
  await page.getByLabel("Last name:").fill("Tanwar");
  await page.waitForTimeout(3000);
});

test("test33",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/");
   await page.getByTitle("Show details for Build your own cheap computer").first().click();
})

test("err",async({page})=>{
  await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.waitForTimeout(3000);
});


test("id143",async({page})=>{
    await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com");
    await page.getByTestId("username").fill("standard_user");
    await page.waitForTimeout(3000);
})

//webelement
test("fi1",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("input#small-searchterms").fill("mobiles");
    await page.waitForTimeout(2000);
      await page.locator("input#small-searchterms").fill("hello");
    await page.waitForTimeout(3000);
    })

test("ty1",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("input#small-searchterms").type("mobiles");
    await page.waitForTimeout(2000);
      await page.locator("input#small-searchterms").type("hello");
    await page.waitForTimeout(3000);
    });

    test("clear and click",async({page})=>{
      await page.goto("https://demowebshop.tricentis.com/");
      await page.locator(".search-box-text").type("hello");
      await page.waitForTimeout(2000);
      await page.locator(".search-box-text").clear();
      await page.waitForTimeout(2000);
      await page.locator(".search-box-text").fill("mobiles");
      // await page.locator(".search-box-text").click();
      await page.click(".search-box-text");
      await page.waitForTimeout(3000);
    });

test("innertext",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
//  let text3 = await page.locator("//a[text()='14.1-inch Laptop']")
// //  console.log(await text3.innerText());

let alltext1 = await page.locator(".product-item");
// console.log(await alltext1.nth(3).innerText());
let count  = await alltext1.count();
for(let i=0;i<count;i++){
  console.log(await alltext1.nth(i).innerText());
}
})


test("textcontent",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
//  let text3 = await page.locator("//a[text()='14.1-inch Laptop']")
// //  console.log(await text3.textContent());

let alltext2 = page.locator(".product-item");
//  console.log(await alltext2.nth(3).textContent());
let count  = await alltext2.count();
for(let i=0;i<count;i++){
  console.log(await alltext2.nth(i).textContent());
}
});

test("allinnertext",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let v=await page.locator(".product-item").allInnerTexts();
  console.log(v);
  
});
test("alltextcontent",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let t1:string[]=await page.locator(".product-item").allTextContents();
  console.log(t1);
  
});

test("inputvalue",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let t1 =await page.locator("input#small-searchterms");
  await t1.fill("hello");
  console.log(await t1.inputValue());
  
})

test("innertext66",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let n = await page.locator("//h2[@class='product-title']/..//a[text()='$25 Virtual Gift Card']").innerText();
console.log(n);

});

test("demm",async({page})=>{
  await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com");
  let i =await page.locator("//div[text()='Swag Labs']").innerText();
  console.log(i);
  
})
test("slap",async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/?utm_source=chatgpt.com");
  let x =await page.locator("#content").allInnerTexts();
  console.log(x);
  let y =await page.locator("#content").allTextContents();
  console.log(y);
  
});

test("wiki",async({page})=>{
  await page.goto("https://www.wikipedia.org/");
 let w = await page.locator("//span[normalize-space(text())='Wikipedia']").innerText();
 console.log(w);
 
 let y =await page.locator(".central-featured").allInnerTexts();
 console.log(y);
 
 let z = await page.locator("//span[normalize-space(text())='Wikipedia']").textContent();
 console.log(z);
 
});

test("demowebshop",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator("//input[@id='small-searchterms']");
  await page.locator("//a[text()='Register']");
  await page.locator("//input[contains(@id,'small')]");
  await page.locator("//input[@type='text' and @id='small-searchterms']");
  await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@type='button']");
  await page.locator("//input[starts-with(@id,'small')]");
 let x1 = await page.locator("(//h2[@class='product-title'])[2]");
 console.log(await x1.innerText());
 await page.locator("//a[normalize-space(text())='Register']");
 await page.locator("//label[text()='Email:']/following::input");
  let x2 = await page.locator("(//h2[@class='product-title'])[position()>4]");
 console.log(await x2.innerText());
});

test("value",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
 let z=  await page.locator("#small-searchterms")
 await z.fill("hello");
console.log(await z.inputValue());
let k =await page.locator("#small-searchterms");
console.log(await k.getAttribute("id"));

});

test("inn",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let v=await page.locator("//strong[text()='Featured products']").innerText();
  console.log(v);
});

test("allinn",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let p = await page.locator("//h2[@class='product-title']").allInnerTexts();
  console.log(p);
});

test("textcont",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let y =await page.locator("//h2[@class='product-title']").allTextContents();
  console.log(y);
  
})

test("allinn2",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let p = await page.locator("//h2[@class='product-title']");
//  console.log(await p.nth(2).innerText());
 let count = await p.count();
 for(let i=0;i<count;i++){
  console.log(await p.nth(i).innerText());
  
 }
});

test("allin",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let r:Locator[]=await page.locator("//h2[@class='product-title']").all();
  for(let a of r){
    console.log(await a.innerText());
    
  }
});

test("1",async({page})=>{
 await page.goto("https://www.saucedemo.com/");
 await page.locator("#user-name").fill("standard_user");
 await page.locator("#password").fill("secret_sauce");
 await page.locator("#login-button").click();
 let t =await page.locator("[alt='Sauce Labs Backpack']")
 await page.waitForTimeout(3000);
 console.log(await t.isVisible());
 
});

test("2",async({page})=>{
  await page.goto("https://www.instagram.com/");
  await page.locator("[name='email']").fill("neeraj");
  await page.locator("[name='pass']").fill("123456");
  let t = await page.locator("[aria-label='Log In']");
  console.log(await t.isEnabled());
})

test("3",async({page})=>{
  await page.goto("https://www.instagram.com/");
  await page.locator("[name='email']").fill("neeraj");
  await page.locator("[name='pass']").fill("123");
  let t = await page.locator("[aria-label='Log In']");
  console.log(await t.isDisabled());
});

test("editable",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  let  t= await page.locator("#user-name");
  console.log(await t.isEditable());
});

test("c and un",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.locator("#female").check();
  await page.locator("#sunday").check();
  await page.locator("#monday").check();
  await page.waitForTimeout(2000);
  await page.locator("#sunday").uncheck();
  await page.locator("#monday").uncheck();
  await page.waitForTimeout(3000);
});

test("ischeck",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  console.log(await page.locator("#male").isChecked());
});


test("waitfor",async({page})=>{
 await page.goto("https://www.saucedemo.com/");
 await page.locator("#user-name").fill("standard_user");
 await page.locator("#password").fill("secret_sauce");
 await page.locator("#login-button").click();
 let t =await page.locator("[alt='Sauce Labs Backpack']")
 await page.locator("[alt='Sauce Labs Backpack']").waitFor({state:"visible",timeout:1000});
 console.log(await t.isVisible());
});

test("tc",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  let x = await page.locator("//input[@type='checkbox' and @class='form-check-input']").all()
  for(let a of x){
    await a.check();
  };
  let y =await page.locator("//input[@type='checkbox' and @class='form-check-input']");
  let count = await y.count();
  for(let i=0;i<3;i++){

      await y.nth(i).uncheck();
      console.log(i); 
  
    
  }})

  test("checkbox exercise", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
   let x = await page.locator("//input[@type='checkbox' and @class='form-check-input']");
   let count = await x.count();
   for(let i=0;i<count;i++){
    if(i===0 || i<3){
    
    await x.nth(i).check();
    }
   }
   await page.waitForTimeout(3000);
});

test("dem33",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
 let x =await page.locator("//div[@class='product-item']");
 await x.count();
 for(let i=0;i<3;i++){
  console.log(await x.nth(i).innerText());
 }
});

//assertion
test("autoassert",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
  await expect(page).toHaveTitle("Demo Web Shop");
  let logo= await page.locator("//img[@alt='Tricentis Demo Web Shop']");
  await expect(logo).toBeVisible();
  let t =await page.locator("input#small-searchterms");
  await t.fill("neeraj");
  await expect(t).toHaveValue("neeraj");
  let x =await page.locator("//strong[text()='Featured products']");
  await expect(x).toHaveText("Featured products");
  let y  = await page.locator("//a[text()='14.1-inch Laptop']")
  await expect(y).toContainText("14.1-inch");

  await expect(page).toHaveScreenshot("demo.png");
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
  expect(urlofapp).toContain("cart");
  await page.locator("#checkout").click();
  expect(urlofapp).toContain("checkout");
});

test("autoretry",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  expect(page).toHaveURL("https://demowebshop.tricentis.com/");
  expect(page).toHaveTitle("Demo Web Shop");

  let text  = await page.locator("//strong[text()='Featured products']");
  await expect(text).toBeVisible();

  let l = await page.locator("#small-searchterms");
  await l.fill("hello");
  await expect(l).toHaveValue("hello");

  let t =await page.locator("//strong[text()='Featured products']");
  await expect(t).toHaveText("Featured products");

   let c  =await page.locator("//strong[text()='Featured products']");
   await expect(c).toContainText("products");
  
  await expect(page).toHaveScreenshot();
});

test("nonretry",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");

let t  = await page.url();
await expect(t).toBe("https://demowebshop.tricentis.com/")

let u = await page.title();
await expect(u).toBe("Demo Web Shop");

let p = await page.locator("//strong[text()='Featured products']").innerText();
await expect(p).toBe("FEATURED PRODUCTS");

let k = await page.locator("//strong[text()='Featured products']").innerText();
await expect(k

).toContain("PRODUCTS");

let y  = await page.locator("//strong[text()='Featured products']").innerText();
await expect(y).toMatch(/PRODUCTS/);

let c = await page.locator("//a").count();
await expect(c).toBeGreaterThan(20);

let x= 1;
expect(x).toBeTruthy();

let z =0;
expect(z).toBeFalsy();

let arr;
expect(arr).toBeUndefined();

});

//.not
test("not",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");

let t  = await page.url();
await expect(t).not.toBe("https://myappp.com")

let u = await page.title();
await expect(u).not.toBe("insta");

let p = await page.locator("//strong[text()='Featured products']").innerText();
await expect(p).not.toBe("demon");
});

//soft

test("soft",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");

let t  = await page.url();
await expect.soft(t).toBe("https://myappp.com")

let u = await page.title();
await expect.soft(u).toBe("insta");

let p = await page.locator("//strong[text()='Featured products']").innerText();
await expect.soft(p).toBe("demon");
});

//webelement
test("web",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill("standard_user");
   await page.waitForTimeout(2000);
   await page.locator("#password").fill("secret_sauce");
   await page.locator("#login-button").click();
//   await page.locator("#user-name").fill("locked_out_user");
//   await page.waitForTimeout(3000);
//   await page.locator("#user-name").clear();
//   await page.locator("#user-name").type("Neeraj");
//   await page.waitForTimeout(2000);
//   await page.locator("#user-name").type("akshay");
});

test("inn33",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
 let kk =await page.locator("input#small-searchterms");
 await kk.fill("hello");
 console.log(kk.inputValue());


 
 
 

  // let i =await page.locator("//strong[text()='Featured products']").innerText();
  // console.log(i);
  
  // let t  =await page.locator("h2.product-title");
  // let count = await t.count();
  // for(let i=0;i<count;i++){
  //   console.log(await t.nth(i).innerText());
    
  // }
  
  // let t  =await page.locator("h2.product-title");
  // let count = await t.count();
  // for(let i=0;i<count;i++){
  //   console.log(await t.nth(i).textContent());
    
  // }
  let p =await page.locator("h2.product-title").allInnerTexts();
  //await page.locator("//strong[text()='Featured products']").allInnerTexts();
  console.log(p);

  let q = await page.locator("h2.product-title").allTextContents();
  console.log(q);
  
});

test("all99",async({page})=>{
  let x = await page.locator("h2.product-title").all();
  for(let a of x){
    console.log(await a.innerText());
  }
})

test("c",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator("//img[@alt='Tricentis Demo Web Shop']").isVisible();

})

test("ig1",async({page})=>{
  await page.goto("https://www.instagram.com/");
  await page.locator("//input[@name='email']").fill("neeraj1997");
  await page.locator("//input[@name='pass']").fill("neeraj19987");
  let pq = await page.locator("//div[@aria-label='Log In']").isEnabled();
  console.log(pq);
  
})

test("ig2",async({page})=>{
  await page.goto("https://www.instagram.com/");
let k =await page.locator("//input[@name='email']");
console.log(await k.getAttribute("name"));


//  console.log(await k.isEditable());

  
  
//   await page.locator("//input[@name='pass']").fill("nee");
//  let pq = await page.locator("//div[@aria-label='Log In']").isDisabled();
//   console.log(pq);
  
})

test("check44",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.locator("#male").check();
  await page.waitForTimeout(2000);
  let k =await page.locator("//input[@class='form-check-input' and @type='checkbox']").all();
  for(let a of k){
    await a.check();
    
  }
  await page.waitForTimeout(2000);
   let k1 =await page.locator("//input[@class='form-check-input' and @type='checkbox']").all();
   for(let b of k1){
    await b.uncheck();
   }
   
   await page.waitForTimeout(2000);
})
test("isch",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
 let z = await page.locator("#male");
 console.log(await z.isChecked());
 
})

test("waitgg",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await page.locator("//input[@placeholder='Username']").fill("standard_user");
  await page.locator("//input[@placeholder='Password']").fill("secret_sauce");
  await page.locator("#login-button").click({timeout:1000});
 let img = await page.locator("//img[@alt='Sauce Labs Backpack']")
 await page.locator("//img[@alt='Sauce Labs Backpack']").waitFor({state:"visible",timeout:1000});
 console.log(await img.isVisible());
 
});

test("dem12",async({page})=>{

  page.setDefaultTimeout(20000);
  await page.goto("https://demowebshop.tricentis.com/");
  let u = await page.url();
  await expect.soft(u,'url dont match').toBe("https://www.saucedemo.com/");
  let t = await page.title();
  await expect.soft(t,'title dont match').toBe("instagram");
  
});

test("dem1234",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.getByAltText("Tricentis Demo Web Shop");
  await page.waitForTimeout(2000)
})

test("dem123",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.getByText("Featured products");
});

test("role",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/");
   await page.getByRole("link",{name:"Log in"}).click();
   await page.getByRole("textbox",{name:"Email:"}).fill("neeraj@gmail.com");
   await page.getByRole("textbox",{name:"Password:"}).fill("neeraj@25041997");
   await page.getByRole("button",{name:"Log in"}).click();
   await page.waitForTimeout(2000);
});
   test("place",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.waitForTimeout(2000);
   })



// test("label11",async({page})=>{
//   await page.goto("https://demowebshop.tricentis.com/");
//   await page.getByLabel("Excellent").click();
//   await page.waitForTimeout(2000);
// })

test("label11",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let  t =await page.getByTitle("Demo Web Shop");
  await expect(t).toBeVisible();
  
});

test("datatest44",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await page.getByTestId("username").fill("standard_user");
  await page.waitForTimeout(2000);
});

test("xp",async({page})=>{
  await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com");
  await page.locator("//input[@id='user-name']").fill("standard_user");
  await page.locator("//input[@id='password']").fill("nikk");

})
test("xp1",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator("//a[text()='Register']").click();

  await page.locator("//a[contains(text(),'Build your own ex')]");
  await page.locator("//a[contains(text(),'14.1-inch Laptop')]/../..//h2[@class='product-title']")
  await page.locator("//strong[starts-with(text(),'Featured')]")
  await page.locator("(//h2[@class='product-title'])[1]");
  await page.locator("(//h2[@class='product-title'])[last()]")
  await page.locator("(//h2[@class='product-title'])[position()>2]")
  await page.locator("(//h2[@class='product-title'])[position()<2]")
  await page.locator("//a[normalize-space(text()='Books')]");
  
});

test("12",async({page})=>{
  page.setDefaultTimeout(2000);
    await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com");
  await page.locator("//input[@id='user-name']").fill("standard_user");
  await page.locator("//input[@id='password']").fill("nikk");
  await page.waitForTimeout(2000);
  await page.getByLabel("Excellent").click({timeout:2000});
})

test("exwait",async({page})=>{
  await page.goto("https://www.amazon.in/");
  await page.locator("input#twotabsearchtextbox").fill("shoes");
  // await page.locator("//div[@role='row']",{hasText:"shoes for woman"}).waitFor();  // for text
  // await page.locator("//div[@role='row']").first().waitFor({timeout:5000});    // for timeout
    await page.locator("//div[@role='row']").first().waitFor({state:"visible"});  // for state
    await page.waitForSelector("//div[@role='row']");
    await page.locator("//div[@role='row']",{hasText:"shoes for woman"}).waitFor({state:"visible",timeout:2000}); //all in one
  let p =await page.locator("//div[@role='row']").allInnerTexts();
  console.log(p);
});


test("aw1",async({page})=>{
  page.setDefaultTimeout(2000);
    await page.goto("https://www.saucedemo.com/");
      await page.locator("//a[text()='Register']").click({timeout:2000});
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.waitForTimeout(2000);

   })

   test("tc2",async({page})=>{
    await page.goto("https://www.amazon.in/");
     await page.locator("[type='submit']").click();
    await page.locator("input#twotabsearchtextbox").fill("mobiles");
    await page.locator("//div[@role='row']").first().waitFor({state:"visible"});
    // await page.locator("//div[@role='row']").first().waitFor({timeout:6000});
    //await page.locator("//div[@role='row']",{hasText:'mobiles under 15000 5g phones'}).waitFor();
    let x  = await page.locator("//div[@role='row']").allInnerTexts();
    console.log(x);
   });

   test("dm",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("input#small-searchterms").fill("hello");
    await Promise.all([
      page.waitForNavigation(),
      page.locator("//input[@class='button-1 search-box-button']").click()
    ]);
    await expect(page).toHaveURL(/search/);
   })

  test("tc5",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("input#small-searchterms").fill("hello");
    // await page.waitForLoadState('load');
    await page.waitForLoadState('domcontentloaded');
     await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
  });

  test("events",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("start downloading");
   let [p]= await Promise.all([
    page.waitForEvent('download'),
    page.locator("#downloadButton").click(),
    ])
    console.log(await p.path());
    
  });

  test("btn",async({page})=>{
    // await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");
    // await page.locator("#btn").click();
    // await expect(page.locator(".text-green-600")).toContainText("Yes");

    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1");
    // await page.locator("#btn_a").click({button:"right",clickCount:2,delay:1000});
    // await page.locator("//div[text()='Yes']").click();
    // await expect(page.locator(".text-green-600")).toContainText("Yes");

    //mouse class
   let box = await page.locator("#btn_a").boundingBox();
    await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{button:"right"});
    await page.locator("//div[text()='Yes']").click();
    await expect(page.locator(".text-green-600")).toContainText("Yes");
  });

  test("db",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2");
    // await page.locator("#btn_a").click({clickCount:2});
    // await page.locator("#btn_a").dblclick();
    // // await page.locator(".btn_a").dbclick();
    // await expect(page.locator(".text-green-600")).toContainText("Yes");
   let b = await page.locator("#btn_a").boundingBox();
   await page.mouse.dblclick(b!.x+b!.width/2,b!.y+b!.height/2);
   await expect(page.locator(".text-green-600")).toContainText("Yes");
  });

   test("demo121",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");
    // await page.locator("#btn_two").click();
    // await expect(page.locator(".text-green-600")).toContainText("No");
    let box = await page.locator("#btn_two").boundingBox();
    await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2);
    await expect(page.locator(".text-green-600")).toContainText("No");
 });



   
   test("autoone",async({page})=>{
   page.setDefaultTimeout(1000);
   await page.goto("https://demowebshop.tricentis.com/");
   await page.getByLabel("Excellent").click({timeout:2000});
   await page.waitForTimeout(2000);
 });

 test("ebwait",async({page})=>{
  await page.goto("https://www.amazon.in/");
  await page.locator("//button[@type='submit']").click();
  await page.locator("input#twotabsearchtextbox").fill("mobiles");
  await page.locator("//div[@role='row']",{hasText:'mobiles under 15000 5g phones'}).waitFor();
  // await page.locator("//div[@role='row']").waitFor({timeout:2000});
  // await page.locator("//div[@role='row']").waitFor({state:"visible",timeout:1000});  
  // await page.waitForSelector("/div[@role='row']");
  let x =await page.locator("//div[@role='row']").allInnerTexts();
  console.log(x);
  
 });

test("pbwait",async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/login");
  await page.locator("#username").fill("tomsmith");
  await page.locator("#password").fill("SuperSecretPassword!");
  await Promise.all([
     page.waitForNavigation(),
     page.locator("//button[@type='submit']").click(),
  ])
  await expect(page.locator(".subheader")).toContainText("Welcome");
})

test("pgl2",async({page})=>{
await page.goto("https://www.amazon.in/");
await page.locator(".nav-cart-icon").click();
await page.waitForLoadState('domcontentloaded');
await page.waitForLoadState('load');
await page.waitForLoadState('networkidle');
await expect(page).toHaveURL(/cart/);
})

test("pg3",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
  await page.locator("#writeArea").fill('enter name and download file');
 let [downloadfile] = await Promise.all([
    page.waitForEvent('download'),
    page.locator("#downloadButton").click(),
  ]);
  console.log(await downloadfile.path());
});
test("skip",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/fileUpload?sublist=0");
 let [t] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.locator("#resume").click(),
  ]);
 console.log(await t.setFiles("C:\\JS26\\arrayiteration.js"))
 
})

test("demo990",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/slider");
  await page.locator("#slide").hover();
  await page.mouse.down();
  let box = await page.locator("#slide").boundingBox();
  await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2);
  await page.mouse.up()

});

test("mouseclick",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");
  await page.locator("#btn").click();
  await expect(page.locator(".text-green-600")).toContainText("Yes");
})

test("mrc",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1");
  // await page.locator("#btn_a").click({button:"right",clickCount:2,timeout:1000});
  // await page.locator("//div[text()='Yes']").click();
  // await expect(page.locator(".text-green-600")).toContainText("Yes");

  let box = await page.locator("#btn_a").boundingBox();
  await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{button:"right"});
  await page.locator("//div[text()='Yes']").click();
  await expect(page.locator(".text-green-600")).toContainText("Yes");

})

test("dc",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2");
//   await page.locator("#btn_b").dblclick();
//  // await page.locator("#btn_b").click({clickCount:2});
//   await expect(page.locator(".text-green-600")).toContainText("No");

  let z = await page.locator("#btn_b").boundingBox();
  await page.mouse.dblclick(z!.x+z!.width/2,z!.y+z!.height/2);
  //await page.mouse.click(z!.x+z!.width/2,z!.y+z!.height/2,{clickCount:2});
  await expect(page.locator(".text-green-600")).toContainText("No");
})

test("hover",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0");
  await page.locator("#circle").hover();
  let box = await page.locator("#circle").boundingBox();
  await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2);
  await page.mouse.down();
  await page.waitForTimeout(5000);
  await page.mouse.up();
})

test("dandd",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");
 let source =  await page.locator("//div[text()='Mobile Cover']");
 let target = await page.locator("//div[text()='Mobile Accessories']/parent::div");
 await source.dragTo(target);
 await page.waitForTimeout(2000);

 let box = await page.locator("//div[text()='Mobile Cover']").boundingBox();
 await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2);
 await page.mouse.down();

 let target1 = await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox();
 await page.mouse.move(target1!.x+target1!.width/2,target1!.y+target1!.height/2);
 await page.mouse.up();
 await page.waitForTimeout(3000);

});
test("scrolling1",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical");
  await page.mouse.wheel(0,700);
  await page.waitForTimeout(2000);
  await page.mouse.wheel(0,-1000)

  await page.goto("https://doodles.google/");
  await page.locator("//h2[text()='Find your Doodle']").scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
});

test("slider11",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/slider?sublist=0");
  await page.locator("#slide").hover();
  await page.mouse.down();
 let z=  await page.locator("#slide").boundingBox()
 await page.mouse.move(z!.x+z!.width/2,z!.y+z!.height/2);
 await page.mouse.up();
 await page.waitForTimeout(2000);
})

test("123",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator("#small-searchterms").click();
  await page.keyboard.press("CapsLock");
  await page.keyboard.press("n");
  await page.keyboard.press("e");
  await page.keyboard.press("e");
  await page.keyboard.press("r");
  await page.keyboard.press("a");
  await page.keyboard.press("j");
});

test("shift", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("#small-searchterms").click();
    await page.keyboard.down("Shift");
    await page.keyboard.press("n");
    await page.keyboard.press("e");
    await page.keyboard.press("e");
    await page.keyboard.press("r");
    await page.keyboard.press("a");
    await page.keyboard.press("j");
    await page.keyboard.up("Shift");
})

test("demo12345",async({page})=>{

   await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com");
   await page.locator("input#small-searchterms").click();
  // await page.keyboard.press("l"); await page.keyboard.press("a"); await page.keyboard.press("p"); await page.keyboard.press("t"); await page.keyboard.press("o"); await page.keyboard.press("p");
  // await page.keyboard.press("Enter");
  // await page.waitForTimeout(3000);
  await page.keyboard.press("P"); await page.keyboard.press("l"); await page.keyboard.press("a"); await page.keyboard.press("y"); await page.keyboard.press("w"); await page.keyboard.press("r"); await page.keyboard.press("i"); await page.keyboard.press("g"); await page.keyboard.press("h"); await page.keyboard.press("t"); await page.keyboard.press("1"); await page.keyboard.press("2"); await page.keyboard.press("3");
  await page.keyboard.press("Backspace"); await page.keyboard.press("Backspace"); await page.keyboard.press("Backspace");
  await expect(page.locator("input#small-searchterms")).toHaveValue("Playwright");
  await page.waitForTimeout(3000)

});

test("key",async({page})=>{
  await page.goto("https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com");
  await page.locator("#name").focus();
  await page.keyboard.type("Manual Testing");
  await page.keyboard.press("Control+A");
  await page.keyboard.press("Control+C");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Control+V");
  await page.waitForTimeout(3000);
})

test("vps",async({browser})=>{
  // let p = await context.newPage();
  // await p.goto("https://demowebshop.tricentis.com/");
  // let c = await context.cookies();
  // console.log(c);
  // await page.goto("https://www.google.com/");
  // await page.setViewportSize({width:500,height:600});
  // let c= await page.viewportSize();
  // console.log(c);
  let c1  = await browser.newContext();
  let p = await c1.newPage();
  await p.goto("https://demowebshop.tricentis.com/");
  await p.waitForTimeout(3000);

  let c2 = await browser.newContext();
  let p2 = await c2.newPage();
  await p2.goto("https://www.google.com/");
  await p2.waitForTimeout(2000);
  
  // await page.screenshot({path:"ss/demo.png"})
  //  let x =await page.viewportSize();
  //  console.log(x);
  // await page.setViewportSize({width:1200,height:800});
  // await page.waitForTimeout(2000);
//  let x = await page.title();
//  console.log(x);
//  await expect(page).toHaveTitle("Demo Web Shop");
// let u = await page.url();
// console.log(u);
// await page.waitForTimeout(2000);
// await page.goto("https://www.google.com/");
// await page.waitForTimeout(2000);


})

test("brw",async({browser})=>{
let c = await browser.newContext();
let p = await c.newPage();
await p.goto("https://demowebshop.tricentis.com/");

let p2 = await c.newPage();
await p2.goto("https://www.google.com/")

})

test("tu",async({})=>{

  let b = await chromium.launch();
  let c = await b.newContext();
  let p = await c.newPage();
  await p.goto("https://demowebshop.tricentis.com/");
  await p.waitForTimeout(2000);
  await p.goBack();
  await p.waitForTimeout(2000);
// let c  = await browser.newContext();
// let p = await c.newPage();
// await p.goto("https://www.google.com/");
// let x  =await c.cookies();
// console.log(x);


// let  p1 = await c.newPage();
// await p1.goto("https://demowebshop.tricentis.com/");
// let y = await c.cookies();
// console.log(y);






//   await page.goto("https://demowebshop.tricentis.com/")
//  let t = await page.title();
//  console.log(t);
//  let u = await page.url();
//  console.log(u);
 
 
});
test("get",async({page})=>{
  // await page.goto("https://demowebshop.tricentis.com/register");
  // await page.getByRole("radio",{name:"Female"}).click();
  // await expect(page.locator("#gender-female")).toBeChecked();
  await page.goto("https://demowebshop.tricentis.com/");
  await page.getByText("14.1-inch Laptop").click();
  let t = await page.getByText("Featured products");
  console.log(await t.innerText());
  
})

// test("lab",async({page})=>{
  // await page.goto("https://the-internet.herokuapp.com/login");
  // await page.getByLabel("Username").fill("tomsmith");
  // await page.getByLabel("Password").fill("SuperSecretPassword!");
  // await page.waitForTimeout(2000);
//   await page.goto("https://demo.playwright.dev/todomvc/");
//   await page.getByPlaceholder("What needs to be done?").fill("hello");
//   await page.waitForTimeout(2000);
// await page.goto("https://demowebshop.tricentis.com/");
// await expect(page.getByAltText("Tricentis Demo Web Shop")).toBeVisible();
// await expect(page.getByAltText("Picture of $25 Virtual Gift Card")).toBeVisible();
// await page.goto("https://demowebshop.tricentis.com/");
// await expect(page.getByTitle("Demo Web Shop")).toBeVisible();
// await page.goto("https://playwrightlab.github.io/");
// await page.mouse.wheel(0,700);
// await page.getByTestId("input-fullname").waitFor({state:"visible"});
// await page.getByTestId("input-fullname").fill("Neeraj");

// await page.goto("https://demowebshop.tricentis.com/");
// await page.locator("#small-searchterms").fill("hello");
// await page.locator("//a[text()='Register']").click();
// await page.locator(".product-title");
// await page.locator("//a[text()='Log in']").click();
// await page.locator("//a");
// await page.locator("//input[@type='text' and @id='small-searchterms']");
// await page.locator("//a[contains(text(),'Reg')]");
// await page.locator("//a[contains(@class,'ico-reg')]");
// await page.locator("//a[contains(@title,'Laptop')]");
// await page.locator("//a[starts-with(text(),'Shopping')]");
// await page.locator("//a[text()='14.1-inch Laptop']");


//relationship

// await page.locator("//a[text()='Register']/parent::li");
// await page.locator("//a[text()='14.1-inch Laptop']/../..//input[@value='Add to cart']");
// await page.locator("//a[text()='14.1-inch Laptop']/../..//span[text()='1590.00']");
// await page.locator("(//h2[@class='product-title'])[2]");
// await page.locator("//a[normalize-space(text())='Products']")

// let v =await page.locator("#small-searchterms").isVisible();
// console.log(v);

// let t =await page.locator("//input[@type='submit']").isEnabled();
// console.log(t);

// let y =await page.locator("#register-button").isDisabled();
// console.log(y);


// await page.goto("https://demowebshop.tricentis.com/register");
// let x = await page.locator("#gender-male");
// console.log(await x.isChecked());

// let x1 =await page.locator("#small-searchterms");
// await x1.fill("Neeraj");
// console.log(await x1.inputValue());


// let  p =await page.locator("//a[text()='$25 Virtual Gift Card']");
// console.log(await p.textContent());

// let q  = await page.locator("//a[text()='14.1-inch Laptop']");
// console.log(await q.innerText());

// let r = await page.locator("#small-searchterms");
// console.log(await r.getAttribute("class"));

// let a =await page.locator("//h2[@class='product-title']").count();
// console.log(a);

// let text =await page.locator("//h2[@class='product-title']");
// let count = await text.count();
// for(let i =0;i<count;i++){
//   console.log(await text.nth(i).innerText());
// }

// let w =await page.locator("//h2[@class='product-title']").allInnerTexts();
// console.log(await w);

// let n :Locator[]=await page.locator("//h2[@class='product-title']").all();
// for(let a of n){
//   console.log(await a.innerText());
  
// }


//  });
// test("1",async({page})=>{
  
// await page.goto("https://demowebshop.tricentis.com/");
// // let x =await page.locator("//strong[text()='Featured products']");
// // console.log(await x.innerText() );
// let y =await page.locator("//h2[@class='product-title']").first();
// // console.log(await y.innerText());
// let z =await page.locator("//h2[@class='product-title']");
// console.log(await z.allInnerTexts());
// let k =await page.locator("//h2[@class='product-title']").count();
// console.log(k);
// let l =await page.locator("(//h2[@class='product-title'])[last()]");
// console.log(await l.innerText());
// let m =await page.locator("(//h2[@class='product-title']")
// console.log(await m.nth(1).innerText());
// console.log((await m.nth(3)).innerText());
// let r =await page.locator("//a");
// console.log(await r.allInnerTexts());
// let p = await page.locator("//div[@class='prices']").allInnerTexts();
// console.log(p);

// let a =await page.locator("#small-searchterms").textContent();
// console.log(a);

// let j =await page.locator("//h2[@class='product-title']").allTextContents();
// console.log(j);


// let w =await page.locator("//h2[@class='product-title']").all();
// for(let a of w){
//   console.log(await a.innerText());
  
// }
// })

  // let u = await page.url();
  // console.log(u);
  // await expect(page).toHaveURL("https://demowebshop.tricentis.com/")
  
  // let t = await page.title();
  // console.log(t);
  // await expect(page).toHaveTitle("Demo Web Shop");
  
  // let logo = await page.locator("//img[@alt='Tricentis Demo Web Shop']");
  // await expect(logo).toBeVisible();

  // let v = await page.locator("#small-searchterms");
  // await v.fill("hello");
  // await expect(v).toHaveValue("hello");

  
  // await expect(page.locator("//a[text()='$25 Virtual Gift Card']")).toHaveText("$25 Virtual Gift Card");

  // await expect(page.locator("//a[text()='$25 Virtual Gift Card']")).toContainText("Gift Card");

  // await page.screenshot({path:"screenshot/newss.png"});
  // await expect(page).toHaveScreenshot("newss.png");

//  let k = await page.url();
//  await expect(k).toContain("demowebshop")

//  let p = await page.url();
//  await expect(p).toMatch(/tricentis/);

//  let l= await page.url();
//  await expect(l).toMatch(/^https/)
//  await expect(l).toMatch(/$/)
// test.only("auto",async({page})=>{
//   await page.goto("https://demowebshop.tricentis.com/");
//  let y = await page.title();
//  await expect.soft(page,"wrong title").toHaveTitle("instagram");
//  let z = await page.url();
//  await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/");
//  console.log(z);
 
// })

test("wait1",async({page})=>{
  // page.setDefaultTimeout(2000);
  // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
  // await page.locator("//input[@placeholder='Username']").fill("Admin");
  // await page.locator("//input[@placeholder='Password']").fill("admin123");
  // await page.locator("//button[@type='submit']").click({timeout:1000});
  // // await page.waitForTimeout(20000);
  // await page.goto("https://demowebshop.tricentis.com/");
//   page.setDefaultTimeout(4000);
//   await page.locator("//a[text()='Register']").click();
//  let x = await page.locator("//h1[text()='Register']");
// await expect(x).toBeVisible();
// console.log((x));
// await page.locator("#small-searchterms").fill("laptop");
// await page.locator("//input[@type='submit' and @value='Search']").click({timeout:5000});
// let y =await page.locator("//h1[text()='Search']")
// await expect(y).toBeVisible();
// await page.goto("https://www.amazon.in/");
// await page.locator("input#twotabsearchtextbox").fill("shoes");
// await page.locator("//div[@role='row']",{hasText:'for woman'}).waitFor(); //text
// await page.locator("//div[@role='row']").waitFor({timeout:3000});
// await page.locator("//div[@role='row']").waitFor({state:"visible",timeout:3000});

await page.goto("https://the-internet.herokuapp.com/login");
await page.locator("#username").fill("tomsmith");
await page.locator("#password").fill("SuperSecretPassword!");
await Promise.all([
  page.waitForNavigation(),
  page.locator("//button[@type='submit']").click(),
])

await expect(page).toHaveURL(/secure/)
});

// test.only("testkeyb",async({page})=>{
// await page.goto("https://www.amazon.in/");
// await page.locator("span.nav-cart-icon").click();
// await page.waitForLoadState('domcontentloaded');
// await page.waitForLoadState('load');
// await page.waitForLoadState('networkidle');
// await page.goto("https://demowebshop.tricentis.com/");
// await page.locator("//a[text()='Register']").click();
// await page.waitForLoadState('domcontentloaded');
// let x =await page.url();
// console.log(x);

// await page.locator("//a[text()='Log in']").click();
// await page.waitForLoadState("load");
// let t = await page.title();
// console.log(t);
// await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
// await page.locator("#writeArea").fill("download this file");
// let [p] =await Promise.all([
//   page.waitForEvent('download'),
//   page.locator("#downloadButton").click(),
// ])
// console.log(await p.path());
// await page.goto("https://the-internet.herokuapp.com/windows");
// let [pq] = await Promise.all([
// page.waitForEvent('popup'),
// page.locator("//a[text()='Click Here']").click(),
// ])
// let y  = await pq.title();
// console.log();
// let x  = await pq.url();
// console.log(x);

//keyboard
// await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
// await page.locator("#name").click();
// await page.keyboard.type("neeraj");
// await page.locator("#email").click();
// await page.keyboard.insertText("neeraj58tanwar@gmail.com");
// await page.keyboard.press("Control+A");
// await page.keyboard.press("Control+C");
// await page.keyboard.press("Tab");
// await page.keyboard.press("Control+V");
// await page.keyboard.down("Tab");
// await page.keyboard.up("Tab");
// await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
// let code =await page.locator("#country_code");
// await code.selectOption({value:'+91'});
// await code.selectOption({label:'+92'});
// await code.selectOption({index:4});
// await page.locator("#male").check();
//await page.goto("https://demowebshop.tricentis.com/");
// await page.locator("#small-searchterms").focus();
// await page.keyboard.down("Shift")
// await page.keyboard.type("n");
// await page.keyboard.type("e");
// await page.keyboard.type("e");
// await page.keyboard.type("r");
// await page.keyboard.type("a");
// await page.keyboard.type("j");
// await page.keyboard.up("Shift");

// await page.locator("#small-searchterms").focus();
// await page.keyboard.insertText("Playwright Testing");
// await page.keyboard.press("Control+A");
// await page.keyboard.insertText("manual testing");
// let x =await page.locator("#small-searchterms")
// console.log(await x.inputValue());
// await page.locator("#small-searchterms").focus();
// await page.keyboard.insertText("manual testing");
// await page.keyboard.press("Home");
// await page.keyboard.insertText("Playwright");
// let y= await page.locator("#small-searchterms");
// console.log(await y.inputValue());
// await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1");
// await page.locator("btn_a").click({button:'right',clickCount:2});
// await expect(page.locator(".text-green-600")).toContainText("Yes");

// //mouse
// await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1");
// let box = await page.locator("btn_a").boundingBox();
// await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{button:"right"});

// await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2");
// await page.locator("#btn_a").click({clickCount:2});
// await page.locator("#btn_a").dblclick();

// let b = await page.locator("#btn_a").boundingBox();
// await page.mouse.click(b!.x+b!.width/2,b!.y+b!.height/2,{clickCount:2});
// await page.mouse.dblclick(b!.x+b!.width/2,b!.y+b!.height/2);

// await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0");
// // await page.locator("#circle").hover();

// let bx  = await page.locator("#circle").boundingBox();
// await page.mouse.move(bx!.x+bx!.width/2,bx!.y+bx!.height/2);
// await page.mouse.down();
// await page.waitForTimeout(2000);
// await page.mouse.up();
// await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");
// let source =await page.locator("//div[text()='Mobile Charger']");
// let target = await page.locator("//div[text()='Mobile Accessories']/parent::div");
// await source.dragTo(target);
// await page.waitForTimeout(2000);

// let box  = await page.locator("//div[text()='Mobile Charger']").boundingBox();
// await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2);
// await page.mouse.down();
// let t  = await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox();
// await page.mouse.move(t!.x+t!.width/2,t!.y+t!.height/2);
// await page.mouse.up();

// await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
// await page.mouse.wheel(0,13000)
// await page.mouse.wheel(0,-500);
// await page.waitForTimeout(3000);

// await page.goto("https://doodles.google/");
// await page.locator("//h2[text()='Find your Doodle']").scrollIntoViewIfNeeded();
// await page.waitForTimeout(2000);
// })

test("dd",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
 let x = await page.locator("#select3");
  //  await x.selectOption({value:'Poland'});
   await x.selectOption({label:'India'});
  //  await x.selectOption({index:1});
  await page.waitForTimeout(3000);

  // let alltext = await x.allTextContents();
  // console.log(alltext);
  // let ivalue = await x.inputValue();
  // console.log(ivalue);
  
  let allopt = await page.locator("#select3 option[value='Germany']").textContent();
  console.log(allopt);
  
})

// test.("mul",async({page})=>{
//   await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1");
//  let m = await page.locator("#select-multiple-native");
// //  await m.selectOption([{value:'Mens Casual Premium Slim Fit T-Shirts '},
// //                        {value:'Mens Cotton Jacket'},
// //                        {value:'Mens Casual Slim Fit'},
// //  ]);
// //  await page.waitForTimeout(3000);
// //  await m.selectOption([{label:'Fjallraven - Foldsac...'},
// //                        {label:'Mens Casual Premium ...'},
// //                        {label:'Mens Casual Slim Fit...'},
// //  ]);
// //  await page.waitForTimeout(3000);
// await m.selectOption([{index:0},
//                           {index:1},
//                         {index:2},
//                         ]);
//                         await page.waitForTimeout(2000);
// await m.selectOption([
//                         ]);
                        
//   await page.waitForTimeout(3000);
// });

test("cust",async({page})=>{
  await page.goto("https://demoqa.com/select-menu");
  await page.locator("#react-select-3-input").click();
  await page.locator("//div[text()='Dr.']").click();
  await page.waitForTimeout(3000);
});

test("as",async({page})=>{
  await page.goto("https://www.amazon.in/");
  await page.locator("#twotabsearchtextbox").fill("laptop");
  let loc =await page.locator("//div[@role='row']").all();
  for(let a of loc){
    let t = await a.innerText();
    if(t?.includes(' under 50k')){
      await a.click();
    }
  }
})

//assignment

test("tc1",async({page})=>{
 await page.goto("https://automationexercise.com/products");
 await page.locator("(//div[@class='product-image-wrapper'])[1]").hover();
 await page.locator("(//p[text()='Blue Top']/..//a[@class='btn btn-default add-to-cart'])[1]").click();
 await expect(page.locator("//p[text()='Your product has been added to cart.']")).toHaveText("Your product has been added to cart.")
});

test("test2",async({page})=>{
 await page.goto("https://www.google.com");
 await page.locator("//textarea[@aria-label='Search']").fill("playw");
 await page.locator("//div[@aria-label='playwright']").first().click();
 await expect(page).toHaveURL(/playwright/);
 await page.waitForTimeout(3000);
})

test("test3",async({page})=>{
  await page.goto("https://www.easemytrip.com");
  await page.locator("//div[text()='Departure Date']").click();
 for (let i = 0; i < 2; i++) {
    await page.locator("#Nxtbtn").click();
}
  await page.locator("(//span[text()='3'])[2]").click();
  ////div[@class='month-title' and normalize-space())='February 2027']/following-sibling::div//span[text()='3']
});

test("test4",async({page})=>{
  await page.goto("https://opensource-demo.orangehrmlive.com");
  await page.locator("[placeholder='Username']").fill("Admin");
  await page.locator("[placeholder='Password']").fill("admin123");
  await page.locator(".oxd-button").click();
  await expect(page).toHaveURL(/dashboard/);
  await page.locator("//span[text()='PIM']").click();
  await page.locator("//a[text()='Add Employee']").click();
  await page.locator("//input[@name='firstName']").fill("srk");
  await page.locator("//input[@name='lastName']").fill("k");
  await page.locator("//button[text()=' Save ']").click();
  await expect(page).toHaveURL(/viewPersonalDetails/,{timeout:30000});
  await page.locator("//a[text()='Employee List']").click();
  await page.locator("(//input[@placeholder='Type for hints...'])[1]").fill("srk");
  await page.locator("//button[text()=' Search ']").click();
  let x =await page.locator("//div[contains(text(),'srk')]");
  await expect(x).toBeVisible();
  await page.locator(".oxd-userdropdown-tab").click();
  await page.locator("//a[text()='Logout']").click();

});

test("f1",async({page})=>{
  //iframe
  // await page.goto("https://playwright-playground.com/frames/iframe");
//    let f = page.frameLocator("//iframe[@title='Embedded Form']");
//    await f.locator("#name").fill("neeraj");
//    await f.locator("//button[@type='submit']").click();
//    await page.waitForTimeout(3000);

//multiple iframe
      // await page.goto("https://playwright-playground.com/frames/nested");
      // await page.mouse.wheel(0,60);
      // let k =await page.frameLocator("//iframe[@name='pay-basic']");
      // await k.locator("//input[@id='card']").first().fill("123",{timeout:20000});
      // await k.locator("//button[text()='Pay']").first().click();
      // await page.waitForTimeout(3000);
 //nested 

 await page.goto("https://playwright-playground.com/frames/nested");
let x = await page.frameLocator("//iframe[@title='Store']");
let y = await x.frameLocator("//iframe[@title='Reviews']");
let z =await y.locator("#review")
await z.fill("excellent");
await page.waitForTimeout(3000);
 })

 test("fr12",async({page})=>{
  await page.goto("https://ui.vision/demo/webtest/frames/");
  let f = page.frameLocator("//frame[@src='frame_1.html']");
  await f.locator("//input[@name='mytext1']").fill("gm"); 

 let p =  page.frameLocator("//frame[@src='frame_2.html']");
 await p.locator("//input[@name='mytext2']").fill("neeraj");

  let k =page.frameLocator("//frame[@src='frame_3.html']");
  let l = k.frameLocator("//iframe");
  let m = l.locator("//span[text()='Hi, I am the UI.Vision IDE']/../../..//div[@class='vd3tt']")
  await m.check();
  await expect(m).toBeChecked();

})

test("dialog123",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/")
   page.on('dialog',(d)=>{
     console.log(d.message());
     console.log(d.type());
     if(d.type()==='alert'){
      expect(d.message()).toContain("I am an alert box!");
      d.accept();
      
     }
     else if(d.type()==='confirm'){
      expect(d.message()).toContain("Press a button!");
      d.dismiss();

     }

     else if(d.type()==='prompt'){
      expect(d.message()).toContain("Please enter your name:");
      expect(d.defaultValue()).toContain("Harry Potter");
     d.accept("neeraj");
     }

     
     
   })

  //alert
  await page.locator("#alertBtn").click();
  await page.waitForTimeout(2000);

 // confirm
  await page.locator("#confirmBtn");
  await page.waitForTimeout(2000);
  //prompt
  await page.locator("promptBtn");
  await page.waitForTimeout(2000);
});

test("sss",async({page})=>{
  await page.goto("https://ui.vision/demo/webtest/frames/");
  let x = await page.frameLocator("//frame[@src='frame_1.html']")
  await x.locator("//input[@name='mytext1']").fill("neeraj");
  await page.waitForTimeout(1000);

  let y  = await page.frameLocator("//frame[@src='frame_2.html']");
  await y.locator("//input[@name='mytext2']").fill("good morning");
  await page.waitForTimeout(2000);

 let z = await page.frameLocator("//frame[@src='frame_3.html']");
 let k = await z.frameLocator("//iframe");
 let l = await k.locator("//span[text()='Hi, I am the UI.Vision IDE']/../../..//div[@id='i6']");
 await l.check();
 await expect(l).toBeChecked();
 await page.waitForTimeout(2000);
});

test("dial",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");


  page.on("dialog",(dial)=>{
    console.log(dial.type());
    console.log(dial.message());

    if(dial.type()==='alert'){
      expect(dial.message()).toContain("I am an alert box!");
      dial.accept();
    }
    else if(dial.type()==="confirm"){
      expect(dial.message()).toContain("Press a button!");
      dial.dismiss();
      
    }
    else if(dial.type()==="prompt"){
      expect(dial.message()).toContain("Please enter your name:");
      expect(dial.defaultValue());
      dial.accept("neeraj");
    }
  })



 





  // await page.locator("#alertBtn").click();
  // await page.waitForTimeout(2000);
  
  // await page.locator("#confirmBtn").click();
  //  await page.waitForTimeout(2000);

  await page.locator("#promptBtn").click();
  await page.waitForTimeout(4000);

})


 test("tandw",async({browser})=>{
    let c = await browser.newContext();
    let p = await c.newPage();
    await p.goto("https://www.flipkart.com/");
    await p.locator("//span[@role='button']").click();
    await p.locator("(//input[@placeholder='Search for Products, Brands and More'])[1]").fill("phones");
    await p.keyboard.press("Enter");
    
    await Promise.all([
      c.waitForEvent('page'),
     p.locator("//div[text()='Samsung Galaxy S25 5G Snapdragon (Silver Shadow, 128 GB)']").click(),
    ])
  
  });

  test("nw",async({browser})=>{
    let c = await browser.newContext();
    let p = await c.newPage();
    await p.goto("https://demoqa.com/browser-windows");
    let [cap] =await Promise.all([
      p.waitForEvent('popup'),
      p.locator("#windowButton").click(),
    ])
    console.log( await cap.title());
    let x =await expect(p.locator("//h1[text()='This is a sample page']"));
    console.log(await cap);   
  })

  test("newtab",async({browser})=>{
    let context= await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    let [tab] = await Promise.all([
      context.waitForEvent('page'),
      page.locator("//button[text()='New Tab']").click(),
    ]);

    await expect(tab).toHaveURL("https://www.pavantestingtools.com/");
    console.log(page.url());
    
  });

   test("newtab1",async({browser})=>{
    let context= await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://demoapps.qspiders.com/ui/browser?sublist=0");

    let [window] = await Promise.all([
      page.waitForEvent('popup'),
      page.locator("(//button[text()='view more'])[1]").click(),
    ]);
      await window.locator("//button[text()='Add to Cart']").click({});
      await page.waitForTimeout(2000);
   })

// test("mw",async({browser})=>{
// let context =  await browser.newContext();
// let pg =  await context.newPage();
// await pg.goto("https://testautomationpractice.blogspot.com/");

// let [child]  = await Promise.all([
//   pg.waitForEvent('popup'),
//   pg.locator("#PopUp").click(),
// ]);

// let x = await context.pages();
// console.log(x.length);
// console.log(x[0].url());
// console.log(x[1].url());
// console.log(x[2].url());

// for (const a of x){
//   let url = await a.url();
//    if(url.includes("https://www.selenium.dev/")){
//    await a.locator('//a[@class="selenium-button selenium-green-on-white text-uppercase fw-bold']")
   
// }

// });

// test("upfile",async({page})=>{
//   await page.goto("https://testautomationpractice.blogspot.com/")
   
  //local system
  //single file
  // await page.locator("#singleFileInput").setInputFiles("C:/Users/FTT/Desktop/Plawright Notes/Assertion.pdf");
  // await page.locator("//button[text()='Upload Single File']").click();
  // await expect(page.locator("#singleFileStatus")).toContainText("Assertion.pdf");

  //multiple files 
  // await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/FTT/Desktop/Plawright Notes/Assertion.pdf","C:/Users/FTT/Desktop/Plawright Notes/Commands.pdf"]);
  // await page.locator("//button[text()='Upload Multiple Files']").click();
  // await expect(page.locator("#multipleFilesStatus")).toHaveText(/Assertion\.pdf[\s\S]*Commands\.pdf/);

  //from project
  //single file
  // await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../uploadfiles/demo.txt")]);
  // await page.locator("//button[text()='Upload Single File']").click();
  //  await expect(page.locator("#singleFileStatus")).toContainText("demo.txt");

   //multiple files
  //  await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"../uploadfiles/demo.txt"),path.join(__dirname,"../uploadfiles/sample.txt")])
  //  await page.locator("//button[text()='Upload Multiple Files']").click();
  //  await expect(page.locator("#multipleFilesStatus")).toHaveText(/demo\.txt[\s\S]*sample\.txt/);

  //  //remove files -- to deselect give empty array
//    await page.locator("#multipleFilesInput").setInputFiles([]);
//    await page.locator("//button[text()='Upload Multiple Files']").click();
//    await expect(page.locator("#multipleFilesStatus")).toHaveText("No files selected.");

// })

test("1pop",async({page})=>{

  
  await page.goto("https://testautomationpractice.blogspot.com/");
  page.once('dialog',(d)=>{
        console.log(d.type());
        console.log(d.message());
        if(d.type()==='alert'){
          expect(d.message()).toContain("I am an alert box!");
          d.accept();
        }

        else if(d.type()==='confirm'){
          expect(d.message()).toContain("Press a button");
          d.accept();
        }
        
        else if(d.type()==='prompt'){
          expect(d.message()).toContain("Please enter your name:");
          expect(d.defaultValue()).toContain("Harry Potter");
          d.accept();
        }
        
  });

  







  await page.locator("#alertBtn").click();
  await page.waitForTimeout(2000)
  await page.locator("#confirmBtn").click()
  await page.waitForTimeout(3000);
  await page.locator("#promptBtn").click()
  await page.waitForTimeout(2000);

});

test("wind",async({browser})=>{
let c =  await browser.newContext();
  let p = await c.newPage();
  await p.goto("https://testautomationpractice.blogspot.com/");

  let [tab]= await Promise.all([
       c.waitForEvent('page'),
       p.locator("//button[text()='New Tab']").click(),
  ])
  await expect(tab).toHaveURL("https://www.pavantestingtools.com/");
});


test("newwind",async({browser})=>{
 let c = await browser.newContext();
 let p = await c.newPage();
 await p.goto("https://demoapps.qspiders.com/ui/browser?sublist=0");

 let [pro]=await Promise.all([
  p.waitForEvent('popup'),
  p.locator("(//button[text()='view more'])[1]").click(),
 ])

 await expect(pro).toHaveURL("https://demoapps.qspiders.com/ui/browser/product/1");
 await pro.locator("//button[text()='Add to Cart']").click();

});

test("mulwind",async({browser})=>{
  let c = await browser.newContext();
  let p = await c.newPage();
  await p.goto("https://testautomationpractice.blogspot.com/");
  
  let [allwindows]=await Promise.all([
    p.waitForEvent('popup'),
    p.locator("#PopUp").click(),
    ]);

   let allwindows1 = await c.pages();
   console.log(allwindows1.length);

console.log(await allwindows1[0].url());
console.log(await allwindows1[1].url());


for(const a of allwindows1){
  const url = await a.url();
  if(url.includes("https://www.selenium.dev/")){
    await a.locator("//a[@class='selenium-button selenium-green-on-white text-uppercase fw-bold']").click();
    await expect(a).toHaveURL("https://www.selenium.dev/documentation/webdriver/getting_started/");
  }
}

})

test("upfile",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");
  //single file from system
  // await page.locator("#singleFileInput").setInputFiles("C:/Users/FTT/Desktop/Plawright Notes/BuiltInLocator.pdf");
  // await page.locator("//button[text()='Upload Single File']").click();
  // await expect(page.locator("#singleFileStatus")).toContainText("BuiltInLocator.pdf")

  //mutlitple files
//   await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/FTT/Desktop/Plawright Notes/Assertion.pdf","C:/Users/FTT/Desktop/Plawright Notes/Commands.pdf"])
//   await page.locator("//button[text()='Upload Multiple Files']").click();
//   await expect(page.locator("#multipleFilesStatus")).toHaveText(/Assertion\.pdf[\s\S]*Commands\.pdf/)
  
//from project 
await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../uploadfiles/sample.txt")]);
await page.locator("//button[text()='Upload Single File']").click();
await expect(page.locator("#singleFileStatus")).toContainText("sample.txt");

//mulfiles
 await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"../uploadfiles/demo.txt"),path.join(__dirname,"../uploadfiles/sample.txt")]);
 page.locator("//button[text()='Upload Multiple Files']").click();
 await expect(page.locator("#multipleFilesStatus")).toHaveText(/demo\.txt[\s\S]*sample\.txt/);


 });

 test("autpop",async({browser})=>{
  let context = await browser.newContext(

    {
      httpCredentials:{
        username:"admin",
        password:"admin"
      }
    }

  )
  let p = await context.newPage();
  await p.goto("https://the-internet.herokuapp.com/basic_auth");
  await expect(p).toHaveURL("https://the-internet.herokuapp.com/basic_auth")
 })

test("notper",async({browser})=>{
  let c = await browser.newContext({
    permissions :["notifications"]
})
   await c.clearPermissions();

  let page = await c.newPage();
  await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0");
  await page.locator("#browNotButton").click();

  let res = await page.evaluate(()=>{
    return Notification.requestPermission();
  })
  console.log(res);
  

})

test("fdonw",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
  await page.locator("#writeArea").fill("i am downloading a file");

  let [downloadfile]=await Promise.all([
    page.waitForEvent('download'),
    page.locator("#downloadButton").click(),
  ]);
   console.log(await downloadfile.path());
   console.log((downloadfile.suggestedFilename()));
   
   
  //store in project
  // let download = "C:/Users/FTT/Desktop/Playwright/downloadfolder";
  // let filename = downloadfile.suggestedFilename();
  // await downloadfile.saveAs(path.join(download,filename))
 
   //store in system
  
    let download  = "C:/Users/FTT/Desktop/DownloadFile";
    let file = downloadfile.suggestedFilename();
    await downloadfile.saveAs(path.join(download,file));
});

// test.only("demodata",async({page})=>{
//   let URl = data.url;
//   let Username = data.username;
//   let Password = data.password;
//   let Assertion = data.assertion;

// await page.goto(URl);
// await page.locator("#user-name").fill(Username);
// await page.locator("#password").fill(Password);
// await page.locator("#login-button").click();
// await expect(page).toHaveURL(Assertion);
// })

// for(let a of mdata){
//   test(`muldata ${a.id}`,async({page})=>{
//     let url = a.url;
//     let user = a.username;
//     let pass = a.password;
//     let assert = a.assertion;

//     await page.goto(url);
//     await page.locator("#user-name").fill(user);
//     await page.locator("#password").fill(pass);
//     await page.locator("#login-button").click();
//     await expect(page).toHaveURL(assert);
//   });
// }


// test.only("single",async({page})=>{
//   let u = data.url;
//   let user = data.username;
//   let pass= data.password;
//   let assert = data.assertion;

//   await page.goto(u);
//   await page.locator("#user-name") .fill(user);
//   await page.locator("#password").fill(pass);
//   await page.locator("#login-button").click();
//   await expect(page).toHaveURL(assert);
// })


// for(const d of mdata){
// test.only(`muldata ${d.id}`,async({page})=>{
//   let U = d.url;
//   let Us = d.username;
//   let P = d.password;
//   let A = d.assertion;

//   await page.goto(U);
//   await page.locator("#user-name").fill(Us);
//   await page.locator("#password").fill(P);
//   await page.locator("#login-button").click();
//   await expect(page).toHaveURL(A);

// })
// }

//  test("singledata",async({page})=>{
//   let book = new excel.Workbook();
//   await book.xlsx.readFile(path.join(__dirname,"../testdata/Book1.xlsx"));
//   let sheet = book.getWorksheet("singleexcel");
//   let url = sheet!.getRow(2).getCell(1).toString();
//   let username = sheet!.getRow(2).getCell(2).toString();
//   let pass = sheet!.getRow(2).getCell(3).toString();
//   console.log(url);
//   console.log(username);
//   console.log(pass);

//app use
//  let book = new excel.Workbook();
//   await book.xlsx.readFile(path.join(__dirname,"../testdata/Book1.xlsx"));
//   let sheet = book.getWorksheet("singleexcel");
//   let url = sheet!.getRow(2).getCell(1).toString();
//   let username = sheet!.getRow(2).getCell(2).toString();
//   let pass = sheet!.getRow(2).getCell(3).toString();
//   await page.goto(url);
//   await page.locator("#user-name").fill(user);
//   await page.locator("#password").fill(pass);
//   await page.locator("#login-button").click();

  

// });

// const rowtotal = 4;
// for(let row=2;row<=rowtotal;row++){
//   test.only(`muldataread ${row}`,async({page})=>{
//     let book  = new excel.Workbook();
//     await book.xlsx.readFile(path.join(__dirname,"../testdata/Book2.xlsx"));
//     let sheet = book.getWorksheet("multipledata");
//     let url = sheet!.getRow(row).getCell(1).toString();
//     let user = sheet!.getRow(row).getCell(2).toString();
//     let pass = sheet!.getRow(row).getCell(3).toString();
//     await page.goto(url);
//     await page.locator("#user-name").fill(user);
//     await page.locator("#password").fill(pass);
//     await page.locator("#login-button").click();
    
//   })

// }

// test.only("writedata",async({page})=>{

//   let book  = new excel.Workbook();
//   await book.xlsx.readFile(path.join(__dirname,"../testdata/Book1.xlsx"));
//   let sheet  = book.getWorksheet("sheet1");
//   if(!sheet){
//     sheet = book.addWorksheet("sheet1");
//     sheet!.getRow(2).getCell(1).value="Playwright";
//     await book.xlsx.writeFile(path.join(__dirname,"../testdata/Book1.xlsx"))

//   }
  
// });

//write data to excdel from app
// test.only("writedata",async({page})=>{
 
//   let book = new excel.Workbook();
//   await book.xlsx.readFile(path.join(__dirname,"../testdata/Book2.xlsx"));
//   let sheet = book.getWorksheet("sheet2");
//   if(!sheet){
//     sheet = book.addWorksheet("sheet1")
//   }
//   await page.goto("https://www.amazon.in/");
//   await page.locator("#twotabsearchtextbox").fill("books");
//   await page.locator("//div[@role='row']").first().waitFor();
//  let data= await page.locator("//div[@role='row']").allTextContents();
//  for(let i=0;i<data.length;i++){
//   sheet!.getRow(i+1).getCell(1).value=data[i];
//  }
// await book.xlsx.writeFile(path.join(__dirname,"../testdata/Book2.xlsx"))
// });


// test.only("registerDemo",async({page})=>{
//   let reg= new Reg(page);
//   await reg.getUrl(data.url);
//   await reg.Details(data.firstname,data.lastname,data.email);
//   await reg.GenderM();
//   await reg.Mobile(data.mobno);
//   await reg.DateofBirth(data.year,data.month);
//   await reg.SelectSub(data.subjects);
//   await reg.H(data.hobbies);
//   await reg.UpFile(data.file);
//   await reg.CAdd(data.currentaddress);
//   await reg.StateandCity(data.state,data.city);
//   await reg.Submitform();
// })

test("xpathpq",async({page})=>{
   await page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com");
   await page.locator("//input[@placeholder='Username']").fill("standard_user");
   await page.locator("//input[contains(@placeholder,'Password')]").fill("secret_sauce");
   await page.locator("//input[@class='submit-button btn_action'] ").click();
   await page.locator("//div[text()='Sauce Labs Backpack']").click();
   await page.locator("//div[text()='Sauce Labs Backpack']/../../..//button[text()='Add to cart']").click();
})

test("csspq",async({page})=>{
  await page.goto("https://demoqa.com/text-box?utm_source=chatgpt.com");
  await page.locator("#userName").fill("neeraj");
  await page.locator("//input[@placeholder='name@example.com']").fill("neeraj58@gmail.com");
  await page.locator("#currentAddress").fill("dewas");
  await page.locator("textarea[id='permanentAddress']").fill("dewas");
  await page.locator("button.btn").click();
  await expect(page.locator("#output")).toBeVisible();
  await expect(page.locator("#name")).toContainText("neeraj");
})

test("getbypq",async({page})=>{
  await page.goto("https://demoqa.com/automation-practice-form?utm_source=chatgpt.com");
  await page.getByPlaceholder("First Name").fill("neeraj");
  await page.getByLabel("Male",{exact:true}).check();
  await page.getByText("Student Registration Form");
  await page.getByRole("button",{name:'Submit'}).click();
})

//saucdemo
// 1. Verify that the login page URL is correct.
// 2. Verify that the Products heading is visible after login.
// 3. Verify that the Add to cart button is enabled.
// 4. Verify the cart count after adding two products.
// 5. Use soft assertions to verify two independent conditions.
// Revise:

test("blpq",async({page})=>{
  await page.goto("https://demoqa.com/automation-practice-form?utm_source=chatgpt.com");
  await page.getByPlaceholder("First Name").fill("neeraj");
  await page.getByPlaceholder("Last Name").fill("tanwar");
  await page.getByPlaceholder("name@example.com").fill("nst@gmail.com");
  await page.getByRole("radio",{name:'Male',exact:true}).check();
  await page.getByPlaceholder("Mobile").fill("8871309028");
  await page.locator("#subjectsInput").first().fill("maths");
  await page.keyboard.press("Enter");
  await page.locator("#hobbies-checkbox-1").check();
  await page.locator("#uploadPicture").setInputFiles("uploadfiles/demo.txt");
  await page.locator("#currentAddress").fill("dewas");
  await page.locator("#state").click();
  await page.locator("//div[text()='NCR']").click();
  await page.locator("#city").click();
  await page.locator("//div[text()='Delhi']").click();
  await page.locator("#submit").click();


})

test("saucedemo",async({page})=>{
  await page.goto("https://www.saucedemo.com/");
  await expect(page).toHaveURL("https://www.saucedemo.com/");
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();
  await expect(page.locator("//span[text()='Products']")).toBeVisible();
  await expect(page.locator("#add-to-cart-sauce-labs-backpack")).toBeEnabled();
  await page.locator("#add-to-cart-sauce-labs-backpack").click();
  await page.locator("#add-to-cart-sauce-labs-bike-light").click();
  await page.locator(".shopping_cart_link").count();




})

test("sstest",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  let ss = Date.now();
//   await page.screenshot({path:'screenshot/dm'+ss+'.png'});
// ;
  let logo = page.getByAltText("Tricentis Demo Web Shop");
  await page.screenshot({path:'screenshot/tws'+ss+'.png',fullPage:true});
});

test("autoss",async({page})=>{
     await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");


});

test.only("pg",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
})

