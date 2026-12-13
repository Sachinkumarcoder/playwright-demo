class dashboardpage {

    constructor(page){
        this.page = page;
        this.allProducts = page.locator('.card-body');
        this.cartBtn = page.locator("//button[@routerlink='/dashboard/cart']");
    }

    async addProductToCart(productname){
        for(let i=0;i<await this.allProducts.count();i++){
            if(await this.allProducts.nth(i).locator("b").textContent() === productname){
                await this.allProducts.nth(i).locator("text =  Add To Cart").click();
                break;
            }
        }
    }

    async clickCartLink(){
        await this.cartBtn.click();
        await page.locator(".cartSection h3").first().waitFor();
    }
}

module.exports = {dashboardpage}

