"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const LogMethod_1 = require("../decorators/LogMethod");
const Required_1 = require("../decorators/Required");
class EmployeeService {
    constructor() {
        this.employees = [];
        this.departments = [];
    }
    addDepartment(department) {
        this.departments.push(department);
        console.log(`Added ${department.getSummary()}`);
    }
    addEmployee(employee, department) {
        const isValid = (0, Required_1.validateRequiredProperties)(employee);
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
    updateSalary(employeeId, newSalary) {
        const employee = this.findEmployeeById(employeeId);
        if (!employee) {
            console.log(`Employee with ID "${employeeId}" not found.\n`);
            return false;
        }
        const oldSalary = employee.salary;
        employee.salary = newSalary;
        console.log(`Updated salary for ${employee.name} (ID: ${employee.id}): $${oldSalary.toLocaleString()} -> $${newSalary.toLocaleString()}\n`);
        return true;
    }
    findEmployeeById(employeeId) {
        return this.employees.find((emp) => emp.id === employeeId);
    }
    listEmployees() {
        console.log("--- Employee Directory ---");
        for (const emp of this.employees) {
            console.log(emp.getDetails());
        }
        console.log("");
    }
    listDepartments() {
        console.log("--- Departments Overview ---");
        for (const dept of this.departments) {
            console.log(dept.getSummary());
        }
        console.log("");
    }
}
exports.default = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
