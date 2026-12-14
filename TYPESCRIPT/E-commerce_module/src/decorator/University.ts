function University(target:Function){
    console.log("University decorator executed..");
    console.log("Class name:",target);
}
@University
export class College{
        name:string;
        
        constructor(name:string) {
            this.name = name;
        console.log("College Object created..");
    }
}
