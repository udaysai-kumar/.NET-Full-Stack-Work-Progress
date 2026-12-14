var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function log(target, propertyKey, descriptor) {
    console.log("Method name :", propertyKey);
    let originalMethod = descriptor.value;
    descriptor.value = function (...a) {
        console.log("Method started");
        if (a[0] === "uday" && a[1] === "uday") {
            originalMethod.apply(this, a);
        }
        else {
            console.log("failed to login");
        }
        console.log("method completed");
    };
}
export class Employee {
    log(username, password) {
        console.log("Employee logged in successfully..");
    }
}
__decorate([
    log
], Employee.prototype, "log", null);
//# sourceMappingURL=AuthUser.js.map