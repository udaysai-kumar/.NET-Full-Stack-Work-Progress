import { OrderType } from "../types/OrderType.js";
export declare class Order {
    protected OrderDetails: OrderType;
    constructor(orderDetails: OrderType);
    getOrder(): OrderType;
}
export declare function callOrders(details: OrderType): OrderType;
//# sourceMappingURL=Orders.d.ts.map