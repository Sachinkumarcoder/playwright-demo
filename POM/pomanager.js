const {loginpage} = require('./loginpage')
const {allorderspage} = require('./allorderspage')
const {Checkoutpage} = require('./checkoutpage')
const {dashboardpage} = require('./dashboardpage')
const {placeorder} = require('./placeorder')
const {thankspage} = require('./thankspage')

class pomanager{

    constructor(page){
        this.page = page;
        this.loginpage = new loginpage(this.page);
    }


    getLoginPage(){
        return this.loginpage
    }
}


module.exports = {pomanager}