"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const LogClass_1 = require("../decorators/LogClass");
const Required_1 = require("../decorators/Required");
let Employee = class Employee {
    constructor(id, name, email, salary, isActive, status, skills, contact, bonus) {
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
    getDetails() {
        const totalCompensation = this.salary + (this.bonus ?? 0);
        return (`ID: ${this.id} | Name: ${this.name} | Email: ${this.email} | ` +
            `Status: ${this.status} | Active: ${this.isActive} | ` +
            `Compensation: $${totalCompensation.toLocaleString()} | ` +
            `Skills: [${this.skills.join(", ")}] | City: ${this.contact.city}`);
    }
};
__decorate([
    Required_1.Required
], Employee.prototype, "id", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "name", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "email", void 0);
Employee = __decorate([
    LogClass_1.LogClass
], Employee);
exports.default = Employee;
