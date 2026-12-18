import { Component } from '@angular/core';
import { HighLights } from '../../directives/high-lights/high-lights';
import { HideMailPipe } from '../../pipes/hide-email/hide-mail-pipe';
import { HidenoPipe } from '../../pipes/hide-phone-no/hideno-pipe';

export interface Student {
  id: number;
  name: string;
  email: string;
  rollNo: string;
  phoneNo: number;
  result: 'Pass' | 'Fail' | 'Pending';
}

@Component({
  selector: 'app-student-list',
  imports: [HighLights, HideMailPipe, HidenoPipe],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  allStudents: Student[] = [
    {
      id: 1,
      name: 'Uday',
      email: 'uday@example.com',
      rollNo: '23B81A1201',
      phoneNo: 9876543210,
      result: 'Pass',
    },
    {
      id: 2,
      name: 'Pujitha',
      email: 'pujitha@example.com',
      rollNo: '23B81A1202',
      phoneNo: 9123456780,
      result: 'Fail',
    },
  ];
}
  