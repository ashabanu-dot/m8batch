// import {test,expect} from "@playwright/test"

// test("Register",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     await page.locator('[class="ico-login"]').click()
//     await page.locator('[id="Email"]').fill("aurora123@gmail.com")
//     await page.locator('[id="Password"]').fill("Test@123")
//     await page.locator('[id="RememberMe"]').click()
//     await page.locator('[value="Log in"]').click()

//     await expect(await page.locator('(//a[@class="account"])[1]')).toContainText("aurora123@gmail.com")

//     // let pageUrl=await page.url()
//     // console.log(pageUrl);

//     // let pageTitle=await page.title();
//     // console.log(pageTitle);

//     // if (pageTitle=="Demo Web Shop"){
//     //     console.log("User logged in successfully");
        
//     // }
//     // else{
//     //     console.log("User login unsuccessful");
        
//     // }
// })

/**json data**** */
// import {test,expect} from "@playwright/test"
// import data from "../../TestData/CommonData.json"

// test("Register",async({page})=>{

//     let url=data.url
//     let email=data.email
//     let password=data.password

//     await page.goto(url)
//     await page.locator('[class="ico-login"]').click()
//     await page.locator('[id="Email"]').fill(email)
//     await page.locator('[id="Password"]').fill(password)
//     await page.locator('[id="RememberMe"]').click()
//     await page.locator('[value="Log in"]').click()

//     await expect(await page.locator('(//a[@class="account"])[1]')).toContainText("aurora123@gmail.com")

//     // let pageUrl=await page.url()
//     // console.log(pageUrl);

//     // let pageTitle=await page.title();
//     // console.log(pageTitle);

//     // if (pageTitle=="Demo Web Shop"){
//     //     console.log("User logged in successfully");
        
//     // }
//     // else{
//     //     console.log("User login unsuccessful");
        
//     // }
// })
/****using utility */
import {test,expect} from "@playwright/test"
import data from "../../TestData/CommonData.json"
import { loginpage } from "../../pages/index1"
import {random} from "../../utils/randomnumber.js"



test("Register",async({page})=>{

    let url=data.url
    let email=data.email
    let password=data.password
    let obj=new loginpage(page)

    await obj.launch(data.url)
    
    await obj.enterdetails(data.email,data.password)

    // await page.goto(url)
    // await page.locator('[class="ico-login"]').click()
    // await page.locator('[id="Email"]').fill(email)
    // await page.locator('[id="Password"]').fill(password)
    // await page.locator('[id="RememberMe"]').click()
    // await page.locator('[value="Log in"]').click()

    await expect(await page.locator('(//a[@class="account"])[1]')).toContainText("aurora123@gmail.com")

    // let pageUrl=await page.url()
    // console.log(pageUrl);

    // let pageTitle=await page.title();
    // console.log(pageTitle);

    // if (pageTitle=="Demo Web Shop"){
    //     console.log("User logged in successfully");
        
    // }
    // else{
    //     console.log("User login unsuccessful");
        
    // }
})
