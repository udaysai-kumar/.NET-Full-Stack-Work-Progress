import { Component } from '@angular/core';
import { EmployeeType } from '../types/employee-type';
import { employees } from '../model/employee-model';
import { CommonModule, CurrencyPipe, DatePipe, LowerCasePipe, UpperCasePipe } from '@angular/common';
import { HighLight } from '../directives/high-lights/high-lights';

@Component({
  imports: [CommonModule, HighLight,DatePipe, LowerCasePipe, UpperCasePipe, CurrencyPipe],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {

  title = "DashBoard"
  allEmployees: EmployeeType[] = employees;
  isDisplay: boolean = false;


  salary = 85000;
  day = new Date();
  name = "Reddy";
  skills = ["html", "css", "js", "angular"]
  address={
    city:"vijayawada",
    zipCode:562104
  }




  role = "user"
  changeStylings() {
    this.isDisplay = this.isDisplay ? false : true;
  }
}