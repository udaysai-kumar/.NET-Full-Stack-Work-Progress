import { Component } from '@angular/core';
import { Students } from './pages/students/students';
import { StudentList } from './pages/student-list/student-list';
import { CourseList } from './pages/course-list/course-list';
import { Recipes } from './pages/recipes/recipes';

@Component({
  imports: [Students, StudentList, CourseList, Recipes],
  selector: "app-root",
  templateUrl:"./app.html",
  styleUrl:"./app.css"
})
export class App {
    name="Home"
}