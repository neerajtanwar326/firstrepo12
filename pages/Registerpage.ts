import { Page,Locator} from "@playwright/test";

class Register{
    page:Page;
    Firstname :Locator;
    Lastname :Locator;
    Email:Locator;
    MaleRadio: Locator;
    FemaleRadio: Locator;
    OtherRadio :Locator;
    Mob :Locator;
    Dob :Locator;
    Year:Locator;
    Month:Locator;
    Date:Locator;
    Subject:Locator;
    SportCb:Locator;
    ReadingCb: Locator;
    MusicCb:Locator;
    UploadFile:Locator;
    CurrentAddress:Locator;
    State:Locator;
    City:Locator;
    Submit:Locator;

    constructor(page:Page){
        this.page=page;
        this.Firstname = page.locator("#firstName");
        this.Lastname= page.locator("#lastName");
        this.Email = page.locator("#userEmail");
        this.MaleRadio= page.locator("#gender-radio-1");
        this.FemaleRadio= page.locator("#gender-radio-2");
        this.OtherRadio=page.locator("#gender-radio-3");
        this.Mob= page.locator("#userNumber");
        this.Dob= page.locator(".react-datepicker-wrapper");
        this.Year= page.locator(".react-datepicker__year-select");
        this.Month= page.locator(".react-datepicker__month-select");
        this.Date= page.locator(".react-datepicker__day");
        this.Subject=page.locator("#subjectsInput");
        this.SportCb =page.locator("#hobbies-checkbox-1");
        this.ReadingCb= page.locator("#hobbies-checkbox-2");
        this.MusicCb= page.locator("#hobbies-checkbox-3");
        this.UploadFile= page.locator("#uploadPicture");
        this.CurrentAddress=page.locator("#currentAddress");
        this.State= page.locator("#state");
        this.City=page.locator("#city");
        this.Submit= page.locator("#submit");
    }

    async launchUrl(url:string){
        await this.page.goto(url);
    }

    async enterDetails(name:string,lname:string,email:string){
        await this.Firstname.fill(name);
        await this.Lastname.fill(lname);
        await this.Email.fill(email);
    }

    async selectGender(gender:string){
        if(gender==="Male"){
            await this.MaleRadio.click();
        }
        else if(gender==="Female"){
            await this.FemaleRadio.click();
        }

        else if(gender ==="Others"){
            await this.OtherRadio.click();
        }
    }
    async enterPhone(mobile:string){
        await this.Mob.fill(mobile);
    }
    
    async selectDate(year:string,month:string){
        await this.Dob.click();
        await this.Year.selectOption({label:year});
        await this.Month.selectOption({label:month});
        await this.Date.first().click();
    }

    async selectSubject(subject:string){
        await this.Subject.fill(subject);
        await this.page.keyboard.press("Enter");
    }
   
    async selectHobbies(hobbies:string[]){
        for (const hobby of hobbies){
            if(hobby ==="Sports"){
                await this.SportCb.click();
            }
            else if(hobby==="Reading"){
                await this.ReadingCb.click();
            }
            else if(hobby==="Music"){
                await this.MusicCb.click();
            }
        }
    }

    async upFile(file:string){
        await this.UploadFile.setInputFiles(file);

}
   async enterCurrentAdd(caddress:string){
    await this.CurrentAddress.fill(caddress);
   }

   async selectCityandState(state:string,city:string){
    await this.State.click();
    await this.page.getByText(state).click();

    await this.City.click();
    await this.page.getByText(city).click();
   }

   async submitForm(){
    await this.Submit.click();
   }

}


export default Register;