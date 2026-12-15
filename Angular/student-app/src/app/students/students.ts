import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StudentCard } from '../student-card/student-card';

@Component({
  selector: 'app-students',
  imports: [StudentCard],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students implements OnInit {
  students = [
    { id: 101, name: 'Uday Sai Kumar', rollNumber: '23481A12K4', department: 'IT', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE11ClxpVeWEp-cdod7OVozFAvCknIfsclIBEJlsYRdT-Wzp7EVMy73Uwu&s=10' },
    { id: 102, name: 'Ananya Sharma', rollNumber: '23481A0512', department: 'CSE', image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Ananya' },
    { id: 103, name: 'Karthik Reddy', rollNumber: '23481A0445', department: 'ECE', image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Karthik' },
    { id: 104, name: 'Sneha Rao', rollNumber: '23481A1238', department: 'IT', image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sneha' },
    { id: 105, name: 'Rohan Verma', rollNumber: '23481A0589', department: 'CSE', image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rohan' },
    { id: 106, name: 'Priya Nair', rollNumber: '23481A0471', department: 'ECE', image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Priya' }
  ];

  filteredStudents: any[] = [];
  selectedDept: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.selectedDept = params['department'] || null;

      if (this.selectedDept) {
        this.filteredStudents = this.students.filter(
          s => s.department === this.selectedDept
        );
      } else {
        this.filteredStudents = this.students;
      }
    });
  }
}