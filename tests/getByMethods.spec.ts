import {test,expect, Locator} from "@playwright/test"
//getByAltText
// test("getByAltText",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     let logo:Locator= page.getByAltText("Tricentis Demo Web Shop",{exact:true})
//     await expect(logo).toBeVisible();
// })

// //getBYText
// test("getBYText",async({page})=>{
//        await page.goto("https://demowebshop.tricentis.com/") 
//        let text:Locator= page.getByText("Featured products");
//        await expect(text).toBeVisible();''
// });

// //getByRole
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
//   });

//getBYLabel
// test("label",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     await page.getByRole("link",{name:"Log in"}).click();
//     await page.getByLabel("Email:").fill("neeraj@1997");
//     await page.getByLabel("Password:").fill("neeraj");
//     await page.waitForTimeout(2000);
// });

//getBYPlaceholder
// test("placeholder",async({page})=>{
//  await page.goto("https://www.amazon.in/");
//  await page.getByPlaceholder("Search Amazon.in").fill("mobiles");
//  await page.waitForTimeout(3000);
// });

// //getBYTitle
// test("title",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/");
//     await page.getByTitle("Show details for Build your own cheap computer").first().click();
//     await page.waitForTimeout(3000);
// });

//testiD
test("testid",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByTestId("username").fill("Neeraj");
    await page.waitForTimeout(3000);
});


