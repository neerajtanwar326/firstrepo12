import {expect, Locator,Page} from "@playwright/test"

export class Login{
    page:Page;
    UserName:Locator;
    Password:Locator;
    Login:Locator;

    constructor(page:Page){
        this.page= page;
        this.UserName = page.locator("#user-name");
        this.Password =  page.locator("#password");
        this.Login= page.locator("#login-button")

    }

    async homePage(url:string,uname:string,pass:string){
        await this.page.goto(url);
        await this.UserName.fill(uname);
        await this.Password.fill(pass);
        await this.Login.click();
    }   
}

export class inventory{
    addproduct :Locator;
    cart:Locator;

    constructor(page:Page){
        this.addproduct = page.locator("#add-to-cart-sauce-labs-backpack");
        this.cart = page.locator(".shopping_cart_link")
    }

    async Add(){
        await this.addproduct.click();
        await this.cart.click();
    }
}

export class check{
    checkout:Locator;
    fname:Locator;
    lname:Locator;
    zippost:Locator;
    continue:Locator;
    finish:Locator;

    constructor(page:Page){
        this.checkout= page.locator("#checkout");
        this.fname = page.locator("#first-name");
        this.lname= page.locator("#last-name");
        this.zippost = page.locator("#postal-code");
        this.continue =page.locator("#continue");
        this.finish= page.locator("#finish")
    }

    async CheckoutPage(name:string,sname:string,post:string){
        await this.checkout.click();
        await this.fname.fill(name);
        await this.lname.fill(sname);
        await this.zippost.fill(post);
        await this.continue.click();
        await this.finish.click();
    }
}

export class Success{
    checktext:Locator;
    homepage:Locator;
    react3:Locator;
    Text:Locator;

    constructor(page:Page){
        this.checktext= page.locator(".complete-header");
        this.homepage= page.locator("#back-to-products");
        this.react3 =page.locator("#react-burger-menu-btn");
       
    }

    async SucCall(){
        await expect(this.checktext).toHaveText("Thank you for your order!")
        await this.homepage.click();
        await this.react3.click();

    }
}

export class Logout{
    logout:Locator;

    constructor(page:Page){
        this.logout= page.locator("#logout_sidebar_link");
    }

    async Out(){
        await this.logout.click();
    }
}

export class lowhigh{
    low :Locator;

    constructor(page:Page){
        this.low =page.locator(".product_sort_container");
    }

    async LowH(){
        await this.low.selectOption({label:'Price (low to high)'})
    }
}

