function log(target:any,propertyKey:string,descriptor:PropertyDescriptor){
    console.log("Method name :",propertyKey)
    let originalMethod = descriptor.value;

    descriptor.value=function(...a:any[]){
        console.log("Method started")
        if(a[0]==="uday"&&a[1]==="uday"){
            originalMethod.apply(this,a)
        }else{
            console.log("failed to login")
        }
        console.log("method completed")
    }
}
export class Employee{
    @log
    log(username: string, password: string){
        console.log("Employee logged in successfully..");
    }
}