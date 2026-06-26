import {random} from "../utils/randomnumber.js"

export class loginpage{
    constructor(page){
        this.page=page;
        this.login=page.locator('[class="ico-login"]')
        this.username=page.locator('[id="Email"]')
        this.password=page.locator('[id="Password"]')
        this.btn=page.locator('[value="Log in"]')
        this.account=page.locator('(//a[@class="account"])[1]')
    }


//? used to launch the application
async launch(url){
    await this.page.goto(url)
}



async enterdetails(username,password){
    await this.login.click()
    let ran=random()
    await this.username.fill(username+ran)
    await this.password.fill(password)
    await this.btn.click()
   
}
}