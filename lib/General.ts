// To provide all reusable methods / functions related to whole application
import {Global} from "./Global";
export class General extends Global{
    //Open Application
    async openApplication(){
        await this.page.goto(this.url);
        await this.page.waitForTimeout(3000);
        console.log("Application Opened");
    }

    //Login to Application

    async loginApplication(){
       await this.page.locator(this.textbox_loginname).fill(this.username);
       await this.page.locator(this.textbox_password).fill(this.password);
       //await this.page.waitForTimeout(3000);
       await this.page.locator(this.button_login).waitFor({state:'visible'});
       
       await this.page.locator(this.button_login).click();
       console.log("Login Completed");
       await this.page.waitForTimeout(3000);

    }

    //Logout from Application
    async logoutApplication()
    {
         await this.page.locator(this.link_logout).click();
         console.log("Logout Completed");
    }

    //Add New Employee
    async addNewEmployee()
    {
        const frame=this.page.frameLocator(this.frame_empinfo);
        await frame.locator(this.button_add).click();
        await frame.locator(this.textbox_emp_firstname).fill(this.emp_firstname);
        await frame.locator(this.textbox_emp_lastname).fill(this.emp_lastname);
        //await this.page.waitForTimeout(3000);
         await frame.locator(this.button_save).waitFor({state:'visible'});
        await frame.locator(this.button_save).click();
        console.log("New Employee Addeed");

    }

    async searchEmployeeID(){

        const frame=this.page.frameLocator(this.frame_empinfo);
       await frame.locator(this.button_back).click();
        console.log("back to search page");
       // await this.page.waitForTimeout(3000);
        await frame.locator(this.dropdown_searchby_empid).waitFor({ state: 'visible' });
       // await this.page.waitForTimeout(3000);
        await frame.locator(this.dropdown_searchby_empid).selectOption({label:'Emp. ID'});
        await frame.locator(this.textbox_search_empid).fill(this.emp_id);
         await frame.locator(this.button_search).waitFor({state:'visible'});
        await frame.locator(this.button_search).click();
        await this.page.waitForTimeout(5000);
        console.log("search completed");
        //await this.page.waitForTimeout(3000);
       
    }

    async editEmployee()
    {
        const frame=this.page.frameLocator(this.frame_empinfo);
        await frame.locator(this.checkbox_employeeid).click();
        console.log("clicked the checkbox");
        await frame.locator(this.link_employeename).click();
        console.log("clicked the link");
        //await this.page.waitForTimeout(1000);
        await frame.locator(this.button_edit).waitFor({state:'visible'});
        await frame.locator(this.button_edit).click();
        console.log("clicked edit button");
        await frame.locator(this.textbox_empnickname).fill(this.emp_nickname);
        console.log("entered nick name");
        await frame.locator(this.combobox_nationalilty).selectOption({label:'INDIANS'});
        console.log("selected nationality");
        await frame.locator(this.combobox_marriagestatus).selectOption({label:'Married'});
        console.log("selected marriage status");
        await frame.locator(this.button_edit).waitFor({state:'visible'});
        await frame.locator(this.button_edit).click();
        console.log("employee details updated");
        //await this.page.waitForTimeout(2000);



    }
    async deleteEmployee()
    {
        const frame=this.page.frameLocator(this.frame_empinfo);
        await frame.locator(this.checkbox_employeeid).click();
        console.log("clicked the checkbox")
        await frame.locator(this.button_delete).waitFor({state:'visible'});
        await frame.locator(this.button_delete).click();
        console.log("emp deleted")
        await this.page.waitForTimeout(1000);
    }
}
