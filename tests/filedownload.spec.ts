import {expect ,test} from "@playwright/test"
import path  from "path"
import fs from "fs"

test("fdownload",async({page})=>{
    
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.locator("#writeArea").fill("i am downaloading a file");
       let [downloadfile] =await Promise.all([
         page.waitForEvent('download'),
        page.locator("#downloadButton").click(),
       
       ])
    console.log(await downloadfile.path());
    console.log(downloadfile.suggestedFilename());


    //how to store file in download folder in project
    let downloadfolder = "C:/Users/FTT/Desktop/Playwright/downloadfolder";
    let filename  = downloadfile.suggestedFilename();
    await downloadfile.saveAs(path.join(downloadfolder,filename))


    //local system
    // let downloadfolder = "C:/Users/FTT/Desktop/downloadfile"
    // let filename = downloadfile.suggestedFilename();
    // await downloadfile.saveAs(path.join(downloadfolder,filename));
    
    
    //to read the data
    // let file  = path.join(downloadfolder,filename);

    // let data  = fs.readFileSync(file,'utf-8');
    // await expect(data).toContain("i am downaloading a file");

     
});
