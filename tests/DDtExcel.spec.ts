import {expect, test} from "@playwright/test"
import path from "path"
import excel from "exceljs"

// test("singldata",async({})=>{
//     let book  = new excel.Workbook();
//     await book.xlsx.readFile(path.join(__dirname,"../testdata/Book1.xlsx"))
//     let sheet = book.getWorksheet("singleexcel");
//     let url = sheet!.getRow(2).getCell(1).toString();    //!not undefined
//     let username = sheet!.getRow(2).getCell(2).toString();
//     let passsword = sheet!.getRow(2).getCell(3).toString();
//     console.log(url);
//     console.log(passsword);
//     console.log(username);
    
    
// })

//for single data read data from excel

// test("singledatawithlogin",async({page})=>{
//     let book =new excel.Workbook();
//     await book.xlsx.readFile(path.join(__dirname,"../testdata/Book1.xlsx"))
//     let sheet = book.getWorksheet("singleexcel");
//     let url = sheet!.getRow(2).getCell(1).toString();
//     let username = sheet!.getRow(2).getCell(2).toString();
//     let passsword = sheet!.getRow(2).getCell(3).toString();
//     await page.goto(url);
//     await page.locator("#user-name").fill(username);
//     await page.locator("#password").fill(passsword);
//     await page.locator("#login-button").click();

// })

// to read multiple data from excel
// const totalrow = 4;
// for(let row=2; row<=totalrow;row++){
    
//     test.only(`multipledata ${row}`,async({page})=>{
//         let book = new excel.Workbook();
//         await book.xlsx.readFile(path.join(__dirname,"../testdata/Book2.xlsx"));
//         let sheet  = book.getWorksheet("multipledata");
//         let url = sheet!.getRow(row).getCell(1).toString();
//         let username = sheet!.getRow(row).getCell(2).toString();
//         let passsword = sheet!.getRow(row).getCell(3).toString();
//         console.log(url);
//         console.log(username);
//         console.log(passsword);
        
        
//     })}

//app use multiple data
const totalrow = 4;
for(let row=2; row<=totalrow;row++){ 
    
    test(`multipledata ${row}`,async({page})=>{     //string interpol to avoid duplicate title
        let book = new excel.Workbook();
        await book.xlsx.readFile(path.join(__dirname,"../testdata/Book2.xlsx"));
        let sheet  = book.getWorksheet("multipledata");
        let url = sheet!.getRow(row).getCell(1).toString();
        let username = sheet!.getRow(row).getCell(2).toString();
        let passsword = sheet!.getRow(row).getCell(3).toString();
    await page.goto(url);
    await page.locator("#user-name").fill(username);
    await page.locator("#password").fill(passsword);
    await page.locator("#login-button").click();
        
    })}

//to write data 

//     test.only("writedata",async()=>{
//         let book = new excel.Workbook();
//         await book.xlsx.readFile(path.join(__dirname,"../testdata/Book1.xlsx"));
//         let sheet = book.getWorksheet("sheet1")   //not present 
//         if(!sheet){
//             sheet = book.addWorksheet("sheet1") //create new worksheet
//         }
//         sheet!.getRow(1).getCell(1).value="Playwright";
//         await book.xlsx.writeFile(path.join(__dirname,"../testdata/Book1.xlsx"))   //save data
//     }
// )

//write data back to excel from application

  test.only("writedata back to excel from app",async({page})=>{
        let book = new excel.Workbook();
        await book.xlsx.readFile(path.join(__dirname,"../testdata/Book1.xlsx"));
        let sheet = book.getWorksheet("sheet2")   
        if(!sheet){
            sheet = book.addWorksheet("sheet2") 
        }
        await page.goto("https://www.amazon.in/");
        await page.locator("#twotabsearchtextbox").fill("books");
        await page.locator("//div[@role='row']").first().waitFor();
        let data =await page.locator("//div[@role='row']").allTextContents();
        for (let i=0;i<=data.length;i++){
            sheet!.getRow(i+1).getCell(1).value=data[i];   //coz row starts from 1
        }
        await book.xlsx.writeFile(path.join(__dirname,"../testdata/Book1.xlsx"))   //save data
    }
)
