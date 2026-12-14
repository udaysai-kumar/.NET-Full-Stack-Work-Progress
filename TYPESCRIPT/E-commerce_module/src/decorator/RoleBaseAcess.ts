function Role(role:string){
    return function(target:Function){
        console.log("Course Decorator executed...");
        console.log("Class:",target);
        console.log("Required Role",role);
        
    }
}
@Role("admin")
class AdminDashboard{
    display(){
        console.log("welcome to admin dashboard")
    }
}
@Role("user")
class UserDashboard{
    display(){
        console.log("welcome to user dashboard")
    }
}
export class AdminDashboard{
    console.log()
}
