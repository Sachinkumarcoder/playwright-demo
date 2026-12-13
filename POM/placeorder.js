class placeorder {

    constructor(page) {
        this.page = page;
        this.selectcountrybtn = this.page.locator("[placeholder*='Country']");
        this.dropdown = this.page.locator(".ta-results");
        this.placeorderbtn = this.page.locator("text=Place Order ");
    }

    async selectcountry(country){
         await this.selectcountrybtn.pressSequentially(country);
         const optioncount = await this.dropdown.locator("button").count();
         for (let i = 0; i < optioncount; i++) {
            if (await this.dropdown.locator("button").nth(i).textContent() === ' India') {
                await this.dropdown.locator("button").nth(i).click();
                break;
            }
         }

    }

    async placeorder(country){
        await this.selectcountry(country);
        await this.placeorderbtn.click();
    }
}

module.exports = {placeorder}