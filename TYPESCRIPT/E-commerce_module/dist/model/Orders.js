export class Order {
    constructor(orderDetails) {
        this.OrderDetails = orderDetails;
    }
    getOrder() {
        return this.OrderDetails;
    }
}
export function callOrders(details) {
    let u1 = new Order(details);
    return u1.getOrder();
}
//# sourceMappingURL=Orders.js.map