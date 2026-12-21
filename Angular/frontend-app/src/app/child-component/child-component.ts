import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child-component',
  imports: [],
  templateUrl: './child-component.html',
  styleUrl: './child-component.css',
})
export class ChildComponent {
  @Input() allSkills: string[] = [];
  @Output() booking = new EventEmitter<string>();

  sendBooking(skill: string) {
    this.booking.emit(`Booked session for ${skill}`);
  }
}