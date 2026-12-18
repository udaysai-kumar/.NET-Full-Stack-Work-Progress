import { Component } from '@angular/core';
import { courses } from '../../model/course-model';
import { CourseType } from '../../types/course-types';

@Component({
  selector: 'app-course-list',
  imports: [],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList {
  allCourses: CourseType[] = courses;
}