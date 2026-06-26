// import {test,expect} from "@playwright/test"

// test("Register",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     await page.locator('[class="ico-register"]').click()
//     await page.locator('[id="gender-female"]').click()
//     await page.locator('[id="FirstName"]').fill("Aurora")
//     await page.locator('[id="LastName"]').fill("Tester")
//     await page.locator('[id="Email"]').fill("aurora7816@gmail.com")
//     await page.locator('[id="Password"]').fill("Test@123")
//     await page.locator('[id="ConfirmPassword"]').fill("Test@123")
//     await page.locator('[id="register-button"]').click()


//     await expect(await page.locator('//div[@class="result"]')).toContainText("Your registration completed")
//     // let pageUrl=await page.url()
//     // console.log(pageUrl);
//     // if (pageUrl=="https://demowebshop.tricentis.com/registerresult/1")
//     // {
//     //     console.log("Registration successful");
        
//     // }
//     // else{
//     //     console.log("Registration unsuccesssful");
        
//     // }
// })

/****json data*** */

import {test,expect} from "@playwright/test"
import data from "../../TestData/CommonData.json"
import {random} from "../../utils/randomnumber.js"

test("Register",async({page})=>{
    let url=data.url
    let ran= random()
    let email=`abc${ran}@gmail.com`
    let password=data.password

    await page.goto(url)
    await page.locator('[class="ico-register"]').click()
    await page.locator('[id="gender-female"]').click()
    await page.locator('[id="FirstName"]').fill("Aurora")
    await page.locator('[id="LastName"]').fill("Tester")
    await page.locator('[id="Email"]').fill(email)
    await page.locator('[id="Password"]').fill(password)
    await page.locator('[id="ConfirmPassword"]').fill(password)
    await page.locator('[id="register-button"]').click()


    await expect(await page.locator('//div[@class="result"]')).toContainText("Your registration completed")
    // let pageUrl=await page.url()
    // console.log(pageUrl);
    // if (pageUrl=="https://demowebshop.tricentis.com/registerresult/1")
    // {
    //     console.log("Registration successful");
        
    // }
    // else{
    //     console.log("Registration unsuccesssful");
        
    // }
})
