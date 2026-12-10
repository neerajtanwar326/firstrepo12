import {expect , test} from "@playwright/test"
import {path} from "path"
 
test.only("fileupload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

     //local system
  //single file
  // await page.locator("#singleFileInput").setInputFiles("C:/Users/FTT/Desktop/Plawright Notes/Assertion.pdf");
  // await page.locator("//button[text()='Upload Single File']").click();
  // await expect(page.locator("#singleFileStatus")).toContainText("Assertion.pdf");

  //multiple files 
  // await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/FTT/Desktop/Plawright Notes/Assertion.pdf","C:/Users/FTT/Desktop/Plawright Notes/Commands.pdf"]);
  // await page.locator("//button[text()='Upload Multiple Files']").click();
  // await expect(page.locator("#multipleFilesStatus")).toHaveText(/Assertion\.pdf[\s\S]*Commands\.pdf/)

  
//from project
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
   await page.locator("#multipleFilesInput").setInputFiles([]);
   await page.locator("//button[text()='Upload Multiple Files']").click();
   await expect(page.locator("#multipleFilesStatus")).toHaveText("No files selected.")

})
