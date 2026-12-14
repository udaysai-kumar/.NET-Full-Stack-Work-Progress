// // import {callUsers} from "./model/Users.js";
// // import {Product} from "./model/Products.js";
// // import {callOrders, Order} from "./model/Orders.js"
// // let user = callUsers({name:"sai",phoneNo:9347084652,address:"viajaywada",age:21,email:"udaysaikumar68@gmail.com"})
// // console.log(user);
// // // let order = callOrders({order_id : 101,order_status:"shipped",order_details : "mobile phone case" ,user_id:12324,delivery_addres:"vijayawada"})
// // // console.log(order);
// // class Display extends Product{
// //     static callProductProperties(){
// //         let p1 = new Product({name:"laptop",brand:"lenovo",price:57999})
// //         console.log(p1.getProducts());
// //         p1.productDetails.name="mobile"
// //         p1.productDetails.brand="realme"
// //         console.log("updated product name:",p1.getProducts());
// //     }
// // }
// // Display.callProductProperties();
// // class DisplayOrders extends Order{
// //     static callOrders(){
// //         let o1 = new Order({order_id : 101,order_status:"shipped",order_details : "mobile phone case" ,user_id:12324,delivery_addres:"vijayawada"});
// //         console.log(o1.getOrder());
// //         o1.getOrder().order_id=102;
// //         o1.getOrder().delivery_addres="machilipatnam";
// //         console.log("updated order details:",o1.getOrder());
// //     }
// // }
// // DisplayOrders.callOrders();
// import { Subject } from "./decorator/Subject.js";
// let n1 = new Subject(".net");
// console.log(n1);
// import { College } from "./decorator/University.js"
// let u1 = new College("srgec");
// console.log(u1);
import { Employee } from './decorator/AuthUser.js';
let e1 = new Employee();
e1.log("uday", "uday");
//# sourceMappingURL=main.js.map