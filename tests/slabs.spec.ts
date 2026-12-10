import {expect ,test} from "@playwright/test"
import data from "../testdata/swaglabs.json"
import { Login } from "../pages/slabs"
import { inventory } from "../pages/slabs"
import { check } from "../pages/slabs"
import { Success } from "../pages/slabs"
import { Logout } from "../pages/slabs"
import { lowhigh } from "../pages/slabs"


test.beforeEach(async({page})=>{
    let sl = new Login(page);
     await sl.homePage(data.url,data.username,data.password);
   
});

test("product",async({page})=>{
     let inv= new inventory(page);
    let ch =new check(page);
    let s = new Success(page);
    let l = new Logout(page);
    await inv.Add();
    await ch.CheckoutPage(data.firstname,data.lastname,data.zip);
    await s.SucCall();
})

test.only("lowprice",async({page})=>{
    let lh = new lowhigh(page);
    await lh.LowH();
    await page.locator(".inventory_list").first().click();
})

test.afterEach(async({page})=>{
    let log = new Logout(page);
    await log.Out();
})