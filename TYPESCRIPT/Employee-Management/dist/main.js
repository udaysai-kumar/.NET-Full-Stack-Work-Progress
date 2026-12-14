"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = require("./models/Department");
const Manager_1 = require("./models/Manager");
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
console.log("=== Employee Management Application ===\n");
const service = new EmployeeService_1.default();
// 1. Create Departments
const engineeringDept = new Department_1.Department("ENG", "Engineering", "Hyderabad");
const hrDept = new Department_1.Department("HR", "Human Resources", "Bengaluru");
service.addDepartment(engineeringDept);
service.addDepartment(hrDept);
console.log("");
// 2. Create Valid Employee & Manager Instances
const devEmployee = new Employee_1.default(101, "Aarav Sharma", "aarav.sharma@company.com", 75000, true, "Full-Time", ["TypeScript", "Node.js", "SQL"], { city: "Hyderabad", phone: "+91-9876543210" }, 5000);
const engManager = new Manager_1.Manager("MGR-201", "Priya Nair", "priya.nair@company.com", 120000, true, "Full-Time", ["System Design", "TypeScript", "Leadership"], { city: "Hyderabad" }, 8, "Engineering", 15000);
// 3. Create an Invalid Employee (missing name and email) to demonstrate @Required validation
const invalidEmployee = new Employee_1.default(102, "", "   ", 50000, true, "Contract", ["Excel"], { city: "Bengaluru" });
// 4. Add Employees (triggers @LogMethod and @Required validation)
service.addEmployee(devEmployee, engineeringDept);
service.addEmployee(engManager, engineeringDept);
service.addEmployee(invalidEmployee, hrDept);
// 5. Update Salary (triggers @LogMethod)
service.updateSalary(101, 82000);
service.updateSalary("EMP-999", 60000);
// 6. Display Final State
service.listEmployees();
service.listDepartments();
