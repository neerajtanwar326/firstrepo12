import {test, expect} from "@playwright/test"

test("key",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await page.locator("#name").click();
    await page.keyboard.type("neeraj");
   // await page.keyboard.insertText("neeraj");

   //press()
   await page.keyboard.press("Control+A");
   await page.keyboard.press("Control+C");
   await page.keyboard.press("Tab");
   await page.keyboard.press("Control+V");
   
   await page.keyboard.down("Tab");
   await page.keyboard.up("Tab");
   await page.keyboard.insertText("neeraj@123");
   await page.waitForTimeout(2000);

});

test.only("123",async({page})=>{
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

test.only("shift", async ({ page }) => {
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
});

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