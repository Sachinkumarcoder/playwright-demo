class ApiUtils {

    constructor(apiContext, loginPayload){
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getToken(){
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload
            }
        );
       const loginResponseJson =  await loginResponse.json();
       const token = loginResponseJson.token;
       return token;
    }

    async createOrder(ordersPayload){
        let response = {};
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: ordersPayload,
                headers: {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                }
            }
        );
        const orderResponsejson = await orderResponse.json();
        const orderID = orderResponsejson.orders[0];
        response.orderID = orderID;
        return response;
    }
}

module.exports = {ApiUtils}