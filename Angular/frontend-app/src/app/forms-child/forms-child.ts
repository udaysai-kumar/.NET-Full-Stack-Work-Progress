import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-forms-child',
  imports: [FormsModule],
  templateUrl: './forms-child.html',
  styleUrl: './forms-child.css',
})
export class FormsChild {
  firstName="";
  lastName="";

  @Output() formData = new EventEmitter<any>();

  handleSubmit(){
    this.formData.emit({fname:this.firstName, lname:this.lastName})
  }
  handleCancel(){
    this.formData.emit({fname:'', lname:''})
  }
}
