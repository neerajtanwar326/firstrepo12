import {test ,expect} from "@playwright/test"
import data from "../testdata/register.json"

test.only("reg",async({page})=>{
  await page.goto(data.url);
  await page.locator("#firstName").fill(data.firstname);
  await page.locator("#lastName").fill(data.lastname);
  await page.locator("#userEmail").fill(data.email);
  await page.getByText(data.gender,{exact:true}).click();
  await page.locator("#userNumber").fill(data.mobno);
  await page.locator("#dateOfBirthInput").click();
  await page.waitForTimeout(1000)
  await page.locator(".react-datepicker__year-select").selectOption(data.year);
  await page.locator(".react-datepicker__month-select").selectOption(data.month);
  await page.locator("//div[@class='react-datepicker__day react-datepicker__day--025']").click();
  await page.locator("#subjectsInput").fill(data.subjects);
  await page.keyboard.press("Enter");
  for(let a of data.hobbies){
    if(a==="Sports"){
      await page.locator("#hobbies-checkbox-1").check();
    }
    else if(a==="Reading"){
      await page.locator("#hobbies-checkbox-2").check();
    }
   
  };
  await page.locator("#uploadPicture").setInputFiles(data.file);
  await page.locator("#currentAddress").fill(data.currentaddress);
  await page.locator("#state").click();
  await page.getByText(data.state,{exact:true}).click();
  await page.locator("#city").click();
  await page.getByText(data.city,{exact:true}).click();
  await page.locator("#submit").click();

})































// test("DemoQA Student Registration Form", async ({ page }) => {
//   await page.goto("https://demoqa.com/automation-practice-form");
//   await page.locator("#firstName").fill(data.firstName);
//   await page.locator("#lastName").fill(data.lastName);
//   await page.locator("#userEmail").fill(http://data.email);
//   await page.getByText(data.gender,{ exact: true }).click();
//   await page.locator("#userNumber").fill("http://data.mobile");
//   await page.locator("#dateOfBirthInput").click();
//   await page.locator(".react-datepicker__month-select").selectOption({ label: data.month });
//   await page.locator(".react-datepicker__year-select").selectOption(data.year);
//   await page.getByText(http://data.day,{ exact: true }).click()
//   await page.locator("#subjectsInput").fill(data.subject);
//   await page.locator("#subjectsInput").press("Enter");
//   await page.getByText(data.hobby, { exact: true }).click();
//   await page.locator("#uploadPicture").setInputFiles(data.picturePath)
//   await page.locator("#currentAddress").fill(data.address);
//   await page.locator("#state").click();
//   await page.getByText(data.state, { exact: true }).click();
//   await page.locator("#city").click();
//   await page.getByText(http://data.city, { exact: true }).click();
//   await page.locator("#submit").click();
//   await expect(page.locator("#example-modal-sizes-title-lg")).toHaveText(
//     "Thanks for submitting the form"
//   )
// }) 



