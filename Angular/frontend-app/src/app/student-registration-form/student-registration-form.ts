import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-student-register-form',
  styleUrl: './student-registration-form.css',
  templateUrl: './student-registration-form.html',
})
export class StudentRegisterForm {
  handleRegister(form: NgForm) {
    if (form.valid) {
      console.log(form.value);
    }
  }
}
