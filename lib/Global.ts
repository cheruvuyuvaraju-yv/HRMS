// To provide Test Data & Objects/elements related to whole application
import {Page} from "@playwright/test";
export class Global{
    constructor (public page:Page){
        this.page=page;

    }

    //************* Test Data *********/
    public url:string ="https://ctcorphyd.com/SureshIT/login.php";
    public username:string="sureshit";
    public password:string="sureshit";
    public emp_firstname:string="jayachandra";
    public emp_lastname:string="chalvai";
    public emp_id:string="4111";
    public emp_nickname:string="raja2";
    //public delete_empid:string="3507";


    //************** Objects/Elements ***********/

    public textbox_loginname="//input[@name='txtUserName']";
    public textbox_password="//input[@name='txtPassword']";
    public button_login="//input[@name='Submit']";
    public link_logout="//a[text()='Logout']";
    //add new employee
    public frame_empinfo="//iframe[@id='rightMenu']";
    public button_add="//input[@value='Add']";
    public textbox_emp_firstname="//input[@name='txtEmpFirstName']";
    public textbox_emp_lastname="//input[@name='txtEmpLastName']";
    public button_save="//input[@id='btnEdit']";
    //search with empid 
    public button_back="//input[@value='Back']";
    public dropdown_searchby_empid="//select[@id='loc_code']";
    public textbox_search_empid="//input[@name='loc_name']";
    public button_search="//input[@value='Search']";
    //edit employee
    public checkbox_employeeid="//input[@name='chkLocID[]']";
    public link_employeename="//a[contains(normalize-space(),'Anand')]"
    public button_edit="//input[@id='btnEditPers']";
    public textbox_empnickname="//input[@name='txtEmpNickName']"
    public combobox_nationalilty="//select[@id='cmbNation']";
    public combobox_marriagestatus="//select[@id='cmbMarital']";

    //delete employee
    public button_delete="//input[@value='Delete']";
}