import Employee, {
  ContactInfo,
  EmployeeID,
  EmploymentStatus,
} from "./Employee";

export class Manager extends Employee {
  public teamSize: number;
  public managedDepartment: string;

  constructor(
    id: EmployeeID,
    name: string,
    email: string,
    salary: number,
    isActive: boolean,
    status: EmploymentStatus,
    skills: string[],
    contact: ContactInfo,
    teamSize: number,
    managedDepartment: string,
    bonus?: number
  ) {
    super(id, name, email, salary, isActive, status, skills, contact, bonus);
    this.teamSize = teamSize;
    this.managedDepartment = managedDepartment;
  }

  public override getDetails(): string {
    return `${super.getDetails()} | Role: Manager (${this.managedDepartment}, Team Size: ${this.teamSize})`;
  }
}