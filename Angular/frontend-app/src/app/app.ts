import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ParentComponent } from './parent-component/parent-component';
import { FormsDetails } from './forms-details/forms-details';
import { EmailDetails } from './email-details/email-details';
import { StudentRegisterForm } from './student-registration-form/student-registration-form';
import { ReactiveLoginForm } from './reactive-login-form/reactive-login-form'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ParentComponent, FormsDetails, EmailDetails, StudentRegisterForm, ReactiveLoginForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}