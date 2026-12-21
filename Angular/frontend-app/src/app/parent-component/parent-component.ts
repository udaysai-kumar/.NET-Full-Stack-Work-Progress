import { Component } from '@angular/core';
import { ChildComponent } from '../child-component/child-component';

@Component({
  selector: 'app-parent-component',
  imports: [ChildComponent],
  templateUrl: './parent-component.html',
  styleUrl: './parent-component.css',
})
export class ParentComponent {
  message = 'Waiting for booking...';
  skills = ['JavaScript', 'TypeScript', 'Angular'];

  receiveData(bookingInfo: string) {
    this.message = bookingInfo;
  }
}