import {Page,Locator} from "@playwright/test"
import data from "../testdata/register.json"

class LoginPage{

    page:Page;
    username :Locator;
    password :Locator;
    loginbutton :Locator;
    assertion :Locator;

    constructor (page:Page){
        this.page =page;
        this.username = page.locator("#user-name");
        this.password = page.locator("#password");
        this.loginbutton = page.locator("#login-button");
        this.assertion = page.locator("//div[text()='Swag Labs']");

    }
    async loginMethods(url:string,username:string,password:string){
        await this.page.goto(url);
        await this.username.fill("standard_user");
        await this.password.fill("secret_sauce");
        await this.loginbutton.click();
    }
}
export default LoginPage;