//To provide actual test scripts for TC002
import {test} from "@playwright/test";
import { General } from "../lib/General";
test("TC003: Search EmployeeID",async ({page})=>{
    let obj=new General(page);
    await obj.openApplication();
    await obj.loginApplication();
    await obj.addNewEmployee();
    await obj.searchEmployeeID();
    await obj.logoutApplication();

})