class allorderspage {

    constructor(page){
        this.page = page;
        this.listOfOrders = this.page.locator("tbody tr");   
        this.totalNoOfOrders = this.page.locator("tbody tr th");     
    }

    async checkOrderIdAvailability(odrid){
        for(let i = 0; i < await this.totalNoOfOrders.count(); i++){
            const roworderid = await this.listOfOrders.nth(i).locator("th").textContent();
            if (odrid.includes(roworderid)){
                await this.listOfOrders.nth(i).getByText("View").click();
                return true;
            }
        }
        return false;
    }
}

module.exports = {allorderspage}