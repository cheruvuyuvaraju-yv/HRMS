//To provide actual test scripts for TC005
import {test} from "@playwright/test";
import { General } from "../lib/General";
test("TC005: Delete Employee",async ({page})=>{
    let obj=new General(page);
    await obj.openApplication();
    await obj.loginApplication();
    await obj.addNewEmployee();
    await obj.searchEmployeeID();
    await obj.editEmployee();
    await obj.searchEmployeeID();
    await obj.deleteEmployee();
    await obj.logoutApplication();

})