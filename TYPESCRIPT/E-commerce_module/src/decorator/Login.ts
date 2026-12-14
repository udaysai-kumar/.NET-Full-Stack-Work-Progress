function validate(target: any, propertyKey: string) {
    let value: any;

    Object.defineProperty(target, propertyKey, {
        configurable: true,
        enumerable: true,

        get: function () {
            return value;
        },

        set: function (newValue: any) {
            if (propertyKey === "username" && newValue.trim() === "") {
                throw new Error("username cannot be empty");
            }

            if (propertyKey === "password" && newValue.trim() === "") {
                throw new Error("Password cannot be empty");
            }

            value = newValue;
        }
    });
}
export class User{
    @validate
    username:string = "user"
    @validate
    password:string="uday";
    login(){
        console.log("login successful")
    }
}
