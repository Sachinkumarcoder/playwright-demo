class Checkoutpage {

    constructor(page) {
        this.page = page;
        this.checkoutbtn = this.page.locator("text=Checkout")
    }

    async clickcheckoutbtn(){
        await this.checkoutbtn.click();
    }
}

module.exports = {Checkoutpage}