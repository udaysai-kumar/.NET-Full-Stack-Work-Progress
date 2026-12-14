import Employee, { EmployeeID } from "../models/Employee";
import { Department } from "../models/Department";
import { LogMethod } from "../decorators/LogMethod";
import { validateRequiredProperties } from "../decorators/Required";

export default class EmployeeService {
  private employees: Employee[] = [];
  private departments: Department[] = [];

  public addDepartment(department: Department): void {
    this.departments.push(department);
    console.log(`Added ${department.getSummary()}`);
  }

  @LogMethod
  public addEmployee(employee: Employee, department?: Department): boolean {
    const isValid = validateRequiredProperties(employee);

    if (!isValid) {
      console.log(`Failed to add employee "${employee.name || "Unknown"}" due to validation errors.\n`);
      return false;
    }

    this.employees.push(employee);
    if (department) {
      department.assignEmployee(employee);
    }

    console.log(`Employee "${employee.name}" added successfully.\n`);
    return true;
  }

  @LogMethod
  public updateSalary(employeeId: EmployeeID, newSalary: number): boolean {
    const employee = this.findEmployeeById(employeeId);

    if (!employee) {
      console.log(`Employee with ID "${employeeId}" not found.\n`);
      return false;
    }

    const oldSalary = employee.salary;
    employee.salary = newSalary;
    console.log(
      `Updated salary for ${employee.name} (ID: ${employee.id}): $${oldSalary.toLocaleString()} -> $${newSalary.toLocaleString()}\n`
    );
    return true;
  }

  public findEmployeeById(employeeId: EmployeeID): Employee | undefined {
    return this.employees.find((emp) => emp.id === employeeId);
  }

  public listEmployees(): void {
    console.log("--- Employee Directory ---");
    for (const emp of this.employees) {
      console.log(emp.getDetails());
    }
    console.log("");
  }

  public listDepartments(): void {
    console.log("--- Departments Overview ---");
    for (const dept of this.departments) {
      console.log(dept.getSummary());
    }
    console.log("");
  }
}