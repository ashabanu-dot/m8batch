// import {test,expect} from "@playwright/test"

// test("Register",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     await page.locator('[class="ico-login"]').click()
//     await page.locator('[id="Email"]').fill("aurora123@gmail.com")
//     await page.locator('[id="Password"]').fill("Test@123")
//     await page.locator('[id="RememberMe"]').click()
//     await page.locator('[value="Log in"]').click()

//     await expect(await page.locator('(//a[@class="account"])[1]')).toContainText("aurora123@gmail.com")

    
//     await page.locator('[id="small-searchterms"]').fill("laptop")
//     await page.locator('[value="Search"]').click()
//     await page.waitForTimeout(3000)
//     await expect(await page.locator('(//a[@href="/141-inch-laptop"])[2]')).toContainText("14.1-inch Laptop")
// })

/**Using Json Data */

// /****Using excel data */

import {test,expect} from "@playwright/test"
import data from "../../TestData/CommonData.json"
import { Workbook } from "exceljs"
import { loginpage } from "../../pages/index1"
import path from "node:path"
import { searchitem } from "../../pages/search"

test("Register",async({page})=>{
    let url=data.url
    let email=data.email
    let password=data.password
    let obj=new loginpage(page)

    await obj.launch(data.url)
    await obj.enterdetails(data.email,data.password)


    //Reading data from excel
    let book= await new Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../TestData/Book1.xlsx"))
    let sheet= await book.getWorksheet("Search_Data")

    let searchItem= await sheet.getRow(2).getCell(2).toString()
    let ExpectedResult=await sheet.getRow(2).getCell(3).toString()

    
    // await page.goto(url)
    // await page.locator('[class="ico-login"]').click()
    // await page.locator('[id="Email"]').fill(email)
    // await page.locator('[id="Password"]').fill(password)
    // await page.locator('[id="RememberMe"]').click()
    // await page.locator('[value="Log in"]').click()

    await expect(await page.locator('(//a[@class="account"])[1]')).toContainText("aurora123@gmail.com")
    // let ExpectedResult="14.1-inch Laptop"
    

    let obj1=new searchitem(page)
    await obj1.searchitemclick(searchItem)

    // await page.locator('[id="small-searchterms"]').fill(searchItem)
    // await page.locator('[value="Search"]').click()
    await page.waitForTimeout(3000)
    await expect(await page.locator('[class="product-title"]')).toContainText(ExpectedResult)
    console.log("Search result displays",await page.locator('[class="product-title"]').textContent());
    
})
