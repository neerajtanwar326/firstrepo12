import {test,expect} from "@playwright/test"

//Standard Dropdown

test("std",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
    let country=  page.locator("#select3");
   await country.selectOption({value:'India'})
    
    let state  = page.locator("#select5");
    await state.selectOption({label:'Madhya Pradesh'});

    let city  =page.locator("//label[text()='City']/..//select");
    await city.selectOption({index:42});

    //to select all options
    let alloptions = await country.allTextContents();
    console.log(alloptions);

    //to print selected option
    let selectedoption = await country.inputValue();
    console.log(selectedoption);

    // to print any option
    let anyoption  = await page.locator("#select3 option[value='Germany']").textContent();
    console.log(anyoption);
    
    
});

//Multiselect Dropdown

test("multi-select",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1");
     let mulitselect =page.locator("#select-multiple-native");
//     //by value
//     await mulitselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
//                                     {value:'Mens Casual Premium Slim Fit T-Shirts '},
//                                     {value:'Mens Cotton Jacket'}
//    ])

    //by label
    //     await mulitselect.selectOption([{label:'Fjallraven - Foldsac...'},
    //                                 {label:'Mens Casual Premium ...'},
    //                                 {label:'Mens Cotton Jacket...'}
    // ])
//    //by index
     await mulitselect.selectOption([{index:0},
                                    {index:1},
                                    {index:2},
    ])

//     //deselect -- just remove the option
    // await mulitselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
    //  will select only one                          
    //])

    //deselect all --empty array
      await mulitselect.selectOption([]);
await page.waitForTimeout(3000);
    
});

//custom dropdown
test("custom",async({page})=>{
  await page.goto("https://demoqa.com/select-menu");
  await page.locator("#react-select-3-input").click();
  await page.locator("//div[text()='Dr.']").click();
  await page.waitForTimeout(3000);
});


//Auto suggestions
test("AutoSuggest",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator("#twotabsearchtextbox").fill("shoes");
    let allsug = await page.locator("//div[@role='row']").all();
    for(let sug of allsug){
        let text = await sug.textContent();
        if(text?.includes(" for woman"))
        {
            await sug.click();
            break;
        }
    }

})

