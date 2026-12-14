import Employee from "./Employee";

export type DepartmentCode = "ENG" | "HR" | "FIN" | "OPS";

export interface IDepartment {
  code: DepartmentCode;
  name: string;
  location: string;
  employees: Employee[];
  assignEmployee(employee: Employee): void;
  getEmployeeCount(): number;
}

export class Department implements IDepartment {
  public code: DepartmentCode;
  public name: string;
  public location: string;
  public employees: Employee[] = [];

  constructor(code: DepartmentCode, name: string, location: string) {
    this.code = code;
    this.name = name;
    this.location = location;
  }

  public assignEmployee(employee: Employee): void {
    this.employees.push(employee);
  }

  public getEmployeeCount(): number {
    return this.employees.length;
  }

  public getSummary(): string {
    return `Department [${this.code}] ${this.name} (${this.location}) - ${this.getEmployeeCount()} employee(s)`;
  }
}