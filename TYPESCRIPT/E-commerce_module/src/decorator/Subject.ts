
function Course(target: Function) {
    console.log("Course Decorator executed..");
    console.log("Class name :", target);
}

@Course
export class Subject {
    name:string;
    constructor(name:string) {
        this.name = name;
        console.log("Subject Object created..");
    }
}


