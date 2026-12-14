import Employee from "./models/Employee";
import { Department } from "./models/Department";
import { Manager } from "./models/Manager";
import EmployeeService from "./services/EmployeeService";

console.log("=== Employee Management Application ===\n");

const service = new EmployeeService();

// 1. Create Departments
const engineeringDept = new Department("ENG", "Engineering", "Hyderabad");
const hrDept = new Department("HR", "Human Resources", "Bengaluru");

service.addDepartment(engineeringDept);
service.addDepartment(hrDept);
console.log("");

// 2. Create Valid Employee & Manager Instances
const devEmployee = new Employee(
  101,
  "Aarav Sharma",
  "aarav.sharma@company.com",
  75000,
  true,
  "Full-Time",
  ["TypeScript", "Node.js", "SQL"],
  { city: "Hyderabad", phone: "+91-9876543210" },
  5000
);

const engManager = new Manager(
  "MGR-201",
  "Priya Nair",
  "priya.nair@company.com",
  120000,
  true,
  "Full-Time",
  ["System Design", "TypeScript", "Leadership"],
  { city: "Hyderabad" },
  8,
  "Engineering",
  15000
);

// 3. Create an Invalid Employee (missing name and email) to demonstrate @Required validation
const invalidEmployee = new Employee(
  102,
  "",
  "   ",
  50000,
  true,
  "Contract",
  ["Excel"],
  { city: "Bengaluru" }
);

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