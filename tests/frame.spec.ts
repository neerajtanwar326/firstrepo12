import{test,expect} from "@playwright/test";
//single frame
test("frame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");

    //page.frame  --can return not null so we use !
    let frame =page.frame({url:'#document (https://ui.vision/demo/webtest/frames/frame_1)'});
    await frame!.locator("//input[@name='mytext1']").fill("neeraj");

    //page.frame locator
    let frame1 = page.frameLocator("//frame[@src='frame_1.html']");
     await frame1.locator("//input[@name='mytext1']").fill("neeraj");

     //framecontent 
     let frame2 = page.locator("//frame[@src='frame_1.html']").contentFrame();
     await frame2.locator("//input[@name='mytext1']").fill("neeraj");

})

//multiple frames
test("multiple frame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");
    let frame1 = page.frameLocator("//frame[@src='frame_1.html']");
     await frame1.locator("//input[@name='mytext1']").fill("gm");

    let frame2 = page.frameLocator("//frame[@src='frame_2.html']");
    await frame2.locator("//input[@name='mytext2']").fill("ga");

    let frame3  = page.frameLocator("//frame[@src='frame_3.html']");
    await frame3.locator("//input[@name='mytext3']").fill("ge");

    let frame4 = page.frameLocator("//frame[@src='frame_4.html']");
    await frame4.locator("//input[@name='mytext4']").fill("gn")

    await page.waitForTimeout(3000);

});


//nested frame
test("nestedframe",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");
   let parentframe = page.frameLocator("//frame[@src='frame_3.html']");
   let childframe = parentframe.frameLocator("//iframe");
   let ele = childframe.locator("//span[text()='I am a human']/../../..//div[@class='AB7Lab Id5V1']");
   await ele.click();
   await page.waitForTimeout(3000);
   await expect(ele).toBeChecked();

});


