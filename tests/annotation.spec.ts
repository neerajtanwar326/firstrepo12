import {test} from "@playwright/test"
test("test1",()=>{
    console.log("test1 executed");  
})

test.skip("test2",()=>{
    console.log("test2 executed");
})

// test.only("test3",()=>{
//     console.log("test3 executed");  
// })

test.fail("fail",async({page})=>{
    await page.goto("https://www.wwecom");
})

test.fixme("fixme",async({page})=>{
    page.goto("https://www.wwe.com");
})

test("slow",async({page})=>{
 test.slow();
 console.log(test.info().timeout);
 await page.goto("https://www.wwe.com")
});

test("timeout",async({page})=>{
    test.setTimeout(60000)
    console.log(test.info().setTimeout)
    await page.goto("https://www.wwe.com")
})

test.describe("login",()=>{

    test("valid login",()=>{
        console.log("valid");  
    })
    test("invalid login",()=>{
        console.log("invalid");
        
    })
});