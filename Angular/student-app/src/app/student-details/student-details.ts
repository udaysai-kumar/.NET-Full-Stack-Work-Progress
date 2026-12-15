import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-student-details',
  imports: [RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails implements OnInit {
  students = [
    { id: 101, name: 'Uday Sai Kumar', rollNumber: '23481A12K4', department: 'IT', email: 'uday@college.edu', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE11ClxpVeWEp-cdod7OVozFAvCknIfsclIBEJlsYRdT-Wzp7EVMy73Uwu&s=10' },
    { id: 102, name: 'Ananya Sharma', rollNumber: '23481A0512', department: 'CSE', email: 'ananya@college.edu', image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Ananya' },
    { id: 103, name: 'Karthik Reddy', rollNumber: '23481A0445', department: 'ECE', email: 'karthik@college.edu', image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Karthik' },
    { id: 104, name: 'Sneha Rao', rollNumber: '23481A1238', department: 'IT', email: 'sneha@college.edu', image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sneha' },
    { id: 105, name: 'Rohan Verma', rollNumber: '23481A0589', department: 'CSE', email: 'rohan@college.edu', image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rohan' },
    { id: 106, name: 'Priya Nair', rollNumber: '23481A0471', department: 'ECE', email: 'priya@college.edu', image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Priya' }
  ];

  student: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.student = this.students.find(s => s.id === id);
    });
  }
}