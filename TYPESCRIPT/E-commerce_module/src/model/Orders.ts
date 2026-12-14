import { OrderType } from "../types/OrderType.js";

export class Order {
    protected OrderDetails: OrderType;
    constructor(orderDetails : OrderType){
        this.OrderDetails = orderDetails;
    }

    public getOrder(): OrderType{
        return this.OrderDetails;
    }
}
export function callOrders(details: OrderType){
    let u1 = new Order(details);
    return u1.getOrder()
}