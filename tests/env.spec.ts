import {test ,expect} from "@playwright/test"
import dotenv from "dotenv"
import LoginPage from "../pages/loginPage";
import data from "../testdata/logindata.json"


test("env",async({page})=>{
    let lp = new LoginPage(page);
    await page.goto(process.env.url!);
    await lp.username.fill(process.env.url!);
    await lp.password.fill(process.env.password!);
    await lp.loginButton.click();
})