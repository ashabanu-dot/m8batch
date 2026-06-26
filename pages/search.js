export class searchitem{
    constructor(page){
        this.page=page; 
        this.searchitem=page.locator('[id="small-searchterms"]')
        this.valueclick=page.locator('[value="Search"]')
}
async searchitemclick(searchItem){
    await this.searchitem.fill(searchItem)
    await this.valueclick.click()

}
}