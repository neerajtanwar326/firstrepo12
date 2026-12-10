import {test} from "@playwright/test"

test("notification",async({browser})=>{
     let context = await browser.newContext({
    permissions:["notifications"]                 //to allow permission
    });
    // await context.clearPermissions();                 //to again deny permisssions

   let page  = await context.newPage();
   await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0");
   await page.locator("#browNotButton").click();
   let result  = await page.evaluate(()=>{                  // to check whether pw deny or accept the permission
    return Notification.requestPermission();
   })
   console.log(result);
   
});

//by default pw will dismiss the permisssions 