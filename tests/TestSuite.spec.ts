import {test} from "@playwright/test";
import { General } from "../lib/General";

test.describe("Test Suite",()=>{
   test("TC001", async ({page})=>{

    let obj =new General(page);
    await obj.openApplication();
    await obj.loginApplication();
    await obj.logoutApplication();

});
    test("TC002: Add New Employee",async ({page})=>{
    let obj=new General(page);
    await obj.openApplication();
    await obj.loginApplication();
    await obj.addNewEmployee();
    await obj.logoutApplication();

});
test("TC003: Search EmployeeID",async ({page})=>{
    let obj=new General(page);
    await obj.openApplication();
    await obj.loginApplication();
    await obj.addNewEmployee();
    await obj.searchEmployeeID();
    await obj.logoutApplication();

})
});