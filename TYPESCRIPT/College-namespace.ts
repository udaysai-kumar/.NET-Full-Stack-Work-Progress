namespace CollegeManagementSystem {
    
    interface studentType{
        name:string;
        age:number;
        branch : string;
        email : string
    }
    interface TeacherType{
        name:string;
        phone :number;
        salary : number;
        email : string;
        role : string;
        address : string
    }

    class Student {
        private name: string;
        private age: number;
        private branch: string;
        private email: string;
        constructor(studentDetails : studentType name: string,age: number,branch: string,email: string){
            this.studentDetails = studentDetails;
        }
    public getStudentDetails() : studentType{
        return {
            this.StudentDetails
        }
    }
    
    }

    class Teachers {
        teacherDetails:TeacherType;
        constructor(teacherDetails : TeacherType){
            this.teacherDetails = teacherDetails
        }
        getTeacherDetails(): TeacherType{
            return this.teacherDetailb
        }
    }
    class Attendance {

    }
}