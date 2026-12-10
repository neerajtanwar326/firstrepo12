import {test,expect} from "@playwright/test"
import Register  from "../pages/Registerpage"
import data from "../testdata/page.json"

test("registerpage",async({page})=>{
    let rp =new Register(page);
    await rp.launchUrl(data.url);
    await rp.enterDetails(data.firstname,data.lastname,data.email);
    await rp.selectGender(data.gender);
    await rp.enterPhone(data.mobileno);
    await rp.selectDate(data.year,data.month);
    await rp.selectSubject(data.subjects);
    await rp.selectHobbies(data.hobbies);
    await rp.upFile(data.file);
    await rp.enterCurrentAdd(data.currentaddresss);
    await rp.selectCityandState(data.state,data.city);
    await rp.submitForm();
})