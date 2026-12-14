import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

// Type aliases & union types
export type EmployeeID = string | number;
export type EmploymentStatus = "Full-Time" | "Part-Time" | "Contract";

// Object type alias with optional property
export type ContactInfo = {
  city: string;
  phone?: string;
};

// Interface
export interface IEmployee {
  id: EmployeeID;
  name: string;
  email: string;
  salary: number;
  isActive: boolean;
  status: EmploymentStatus;
  skills: string[];
  contact: ContactInfo;
  bonus?: number;
  getDetails(): string;
}

@LogClass
export default class Employee implements IEmployee {
  @Required
  public id: EmployeeID;

  @Required
  public name: string;

  @Required
  public email: string;

  public salary: number;
  public isActive: boolean;
  public status: EmploymentStatus;
  public skills: string[];
  public contact: ContactInfo;
  public bonus?: number;

  constructor(
    id: EmployeeID,
    name: string,
    email: string,
    salary: number,
    isActive: boolean,
    status: EmploymentStatus,
    skills: string[],
    contact: ContactInfo,
    bonus?: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.salary = salary;
    this.isActive = isActive;
    this.status = status;
    this.skills = skills;
    this.contact = contact;
    this.bonus = bonus;
  }

  public getDetails(): string {
    const totalCompensation = this.salary + (this.bonus ?? 0);
    return (
      `ID: ${this.id} | Name: ${this.name} | Email: ${this.email} | ` +
      `Status: ${this.status} | Active: ${this.isActive} | ` +
      `Compensation: $${totalCompensation.toLocaleString()} | ` +
      `Skills: [${this.skills.join(", ")}] | City: ${this.contact.city}`
    );
  }
}