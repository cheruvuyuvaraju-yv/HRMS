//To provide actual test scripts for TC004
import {test} from "@playwright/test";
import { General } from "../lib/General";
test("TC004: Edit Employee",async ({page})=>{
    let obj=new General(page);
    await obj.openApplication();
    await obj.loginApplication();
    await obj.addNewEmployee();
    await obj.searchEmployeeID();
    await obj.editEmployee();
    await obj.logoutApplication();

})