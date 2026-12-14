"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(code, name, location) {
        this.employees = [];
        this.code = code;
        this.name = name;
        this.location = location;
    }
    assignEmployee(employee) {
        this.employees.push(employee);
    }
    getEmployeeCount() {
        return this.employees.length;
    }
    getSummary() {
        return `Department [${this.code}] ${this.name} (${this.location}) - ${this.getEmployeeCount()} employee(s)`;
    }
}
exports.Department = Department;
