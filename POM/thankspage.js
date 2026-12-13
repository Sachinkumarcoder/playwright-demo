class thankspage{

    constructor(page){
        this.page = page;
        this.orderIdText = this.page.locator(".em-spacer-1 .ng-star-inserted");
        this.myordersbtn = this.page.locator("//button[@routerlink='/dashboard/myorders']");
    }

    async getOrderId(){

        const orderId = await this.orderIdText.textContent();
        await this.myordersbtn.click();
        this.page.locator("tbody").waitFor();
        return orderId;
    }
}

module.exports = {thankspage}