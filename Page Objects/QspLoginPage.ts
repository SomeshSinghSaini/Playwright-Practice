import {expect, type Locator, type Page }  from "@playwright/test";

export class QspLoginPage{

    readonly page: Page;
    readonly emailTextfield: Locator;
    readonly passwordTextField: Locator;
    readonly loginButton: Locator;
    readonly thisButtonDoesNotExist: Locator;

    constructor(page:Page){

        this.page = page;
        this.emailTextfield = page.getByPlaceholder('Enter your email');
        this.passwordTextField = page.getByPlaceholder('Enter your password');
        this.loginButton = page.getByRole('button', {name:'Login'});
        // this.thisButtonDoesNotExist = page.locator('#none');

    }

    async login (email:string, password:string){
        await expect(this.emailTextfield).toBeEditable();
        await expect(this.passwordTextField).toBeEditable();
        await this.emailTextfield.fill(email);
        await this.passwordTextField.fill(password);
        // await this.thisButtonDoesNotExist.click();
        await this.loginButton.click();
    }

    async navigateTo(url:string){
        this.page.goto(url);
    }

    async getEmailTextField(){
        return this.emailTextfield;
    }

    async getPasswordTextField(){
        return this.passwordTextField;
    }

    async getLoginButton(){
        return this.loginButton;
    }

}