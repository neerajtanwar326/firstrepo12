import{test, expect} from "@playwright/test"

test("dialog",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

//no event it will automaically cancel

    //simple alert
    await page.locator("#alertBtn").click();

    //confirm
    await page.locator("#confirmBtn").click();

    //prompt
    await page.locator("#promptBtn").click();
});




//handling dialogs
test("dialog1",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

 page.on('dialog',(dialog)=>{
    console.log(dialog.type());
    console.log(dialog.message());
    if(dialog.type() ==='alert'){
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept();
    }
    else if(dialog.type()==='confirm'){

    
    expect(dialog.message()).toContain("Press a button!");
    dialog.accept();
    }
    else if(dialog.type() === "prompt"){
        expect(dialog.message()).toContain("Please enter your name:");
        expect(dialog.defaultValue()).toContain("Harry Potter");
        dialog.accept("neeraj");
    }


 })

    //simple alert
    await page.locator("#alertBtn").click();

    //confirm
    await page.locator("#confirmBtn").click();
    await expect(page.locator("#demo")).toContainText("You pressed OK!");


    //prompt
    await page.locator("#promptBtn").click();
    await expect(page.locator("#demo")).toContainText("Hello neeraj! How are you today?");
})

//page.once
test.only("dialog2",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

 page.once('dialog',(dialog)=>{
    console.log(dialog.type());
    console.log(dialog.message());
    if(dialog.type() ==='alert'){
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept();
    }
    else if(dialog.type()==='confirm'){

    
    expect(dialog.message()).toContain("Press a button!");
    dialog.accept();
    }
    else if(dialog.type() === "prompt"){
        expect(dialog.message()).toContain("Please enter your name:");
        expect(dialog.defaultValue()).toContain("Harry Potter");
        dialog.accept("neeraj");
    }


 })

    //simple alert
    await page.locator("#alertBtn").click();   // it will execute 

    //confirm
    await page.locator("#confirmBtn").click();
    await expect(page.locator("#demo")).toContainText("You pressed Cancel!");  //get automatic cancel by pw


    //prompt
    await page.locator("#promptBtn").click();
    await expect(page.locator("#demo")).toContainText("User cancelled the prompt.");   //get automatic cancel by pw
})
