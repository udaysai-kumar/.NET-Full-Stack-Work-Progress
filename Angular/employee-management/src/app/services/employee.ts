import { Injectable } from '@angular/core';

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
}

export interface Task {
  id: number;
  title: string;
  dueDate: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  employees: Employee[] = [
    { id: 101, name: 'Rahul Sharma', email: 'employee@gmail.com', department: 'Engineering', designation: 'Frontend Developer' },
    { id: 102, name: 'Priya Nair', email: 'priya@company.com', department: 'Engineering', designation: 'Backend Developer' },
    { id: 103, name: 'Amit Verma', email: 'amit@company.com', department: 'HR', designation: 'HR Manager' },
    { id: 104, name: 'Sneha Reddy', email: 'sneha@company.com', department: 'Finance', designation: 'Accountant' },
    { id: 105, name: 'Kiran Patel', email: 'kiran@company.com', department: 'Design', designation: 'UI/UX Designer' }
  ];

  tasks: Task[] = [
    { id: 1, title: 'Implement Role-Based Auth Guards', dueDate: '2026-12-20', status: 'Completed' },
    { id: 2, title: 'Build Employee Dashboard UI', dueDate: '2026-12-22', status: 'In Progress' },
    { id: 3, title: 'Write Unit Tests for Services', dueDate: '2026-12-25', status: 'Pending' },
    { id: 4, title: 'Update Project Documentation', dueDate: '2026-12-28', status: 'Pending' }
  ];

  getEmployees(): Employee[] {
    return this.employees;
  }

  getTasks(): Task[] {
    return this.tasks;
  }
}