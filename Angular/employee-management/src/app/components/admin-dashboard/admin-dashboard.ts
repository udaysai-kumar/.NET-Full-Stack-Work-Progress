import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../services/auth';
import { EmployeeService } from '../../services/employee';
import { EmployeeListComponent } from '../employee-list/employee-list';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, EmployeeListComponent],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboardComponent implements OnInit {
  user: User | null = null;
  totalEmployees = 0;

  constructor(
    private authService: AuthService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    this.totalEmployees = this.employeeService.getEmployees().length;
  }
}