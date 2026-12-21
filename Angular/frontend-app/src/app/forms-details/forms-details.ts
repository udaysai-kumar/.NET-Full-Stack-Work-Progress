import { Component } from '@angular/core';
import { FormsChild } from '../forms-child/forms-child'

interface ReceivedChildData {
  fname: string;
  lname: string;
}

@Component({
  selector: 'app-forms-details',
  standalone: true,
  imports: [FormsChild],
  templateUrl: './forms-details.html',
  styleUrl: './forms-details.css',
})
export class FormsDetails {
  firstName: string = '';
  lastName: string = '';
  
  receivedChildData(data: ReceivedChildData): void {
    this.firstName = data.fname;
    this.lastName = data.lname;
  }
}
