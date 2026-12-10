import {expect ,test} from "@playwright/test"
import data from "../testdata/singledata.json"
import multipledata from "../testdata/multipledata.json"
import validandinvalid from "../testdata/validandinvalid.json"


// test("singledata",async()=>{
//     console.log(data.url);
//     console.log(data.username);
//     console.log(data.password);
//     console.log(data.assertion);  
    
// })

// test("sauceloginwithsinglesetofdata",async({page})=>{
//     let URL = data.url;
//     let Username = data.username;
//     let Password = data.password;
//     let Assertion = data.assertion;

//     await page.goto(URL);
//     await page.locator("#user-name").fill(Username);
//     await page.locator("#password").fill(Password);
//     await page.locator("#login-button").click();
//     await expect(page).toHaveURL(Assertion);
// })

// for (const d of multipledata)
// {
//     test(`multipledata ${d.id}`,()=>{
//         console.log(d.url);
//         console.log(d.username)
//         console.log(d.password);
//         console.log(d.assertion);      

// })


// for(const d of multipledata){

//     test.only(`sauceloginwithsinglesetofdata ${d.id}`,async({page})=>{
//        let URL = d.url;    
//        let Username = d.username;
//        let Password = d.password;
//        let Assertion = d.assertion;
//        await page.goto(URL);
//     await page.locator("#user-name").fill(Username);
//     await page.locator("#password").fill(Password);
//     await page.locator("#login-button").click();
//     await expect(page).toHaveURL(Assertion);
   
// })
// }

for (const d of validandinvalid.valid){
    test.only(`valid ${d.id}`,async({page})=>{
    let URL = d.url;    
    let Username = d.username;
    let Password = d.password;
    let Assertion = d.assertion;
    await page.goto(URL);
    await page.locator("#user-name").fill(Username);
    await page.locator("#password").fill(Password);
    await page.locator("#login-button").click();
    await expect(page).toHaveURL(Assertion);
   
        
    })
}

for(const d of validandinvalid.invalid){
      test.only(`invalid ${d.id}`,async({page})=>{
    let URL = d.url;    
    let Username = d.username;
    let Password = d.password;
    let Assertion = d.assertion;
    await page.goto(URL);
    await page.locator("#user-name").fill(Username);
    await page.locator("#password").fill(Password);
    await page.locator("#login-button").click();
    await expect(page).toHaveURL(Assertion);
   
        
    })
}

