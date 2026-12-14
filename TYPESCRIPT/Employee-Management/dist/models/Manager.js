"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const Employee_1 = __importDefault(require("./Employee"));
class Manager extends Employee_1.default {
    constructor(id, name, email, salary, isActive, status, skills, contact, teamSize, managedDepartment, bonus) {
        super(id, name, email, salary, isActive, status, skills, contact, bonus);
        this.teamSize = teamSize;
        this.managedDepartment = managedDepartment;
    }
    getDetails() {
        return `${super.getDetails()} | Role: Manager (${this.managedDepartment}, Team Size: ${this.teamSize})`;
    }
}
exports.Manager = Manager;
