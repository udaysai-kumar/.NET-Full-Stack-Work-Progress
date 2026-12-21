import { AbstractControl,ValidationErrors } from "@angular/forms";
import { ValidationError } from "@angular/forms/signals";
export function passwordValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.value;
    if(!password){
        return null;
    }
const  hasUpperCase =  /[A-Z]/.test(password);
const  hasLowerCase  =/[a-z]/.test(password);
const  hasNumber = /[0-9]/.test(password);
const  hasSpecialChar = /[^A-Za-z0-9\s]/.test(password);
const  hasMinLength = password.length >= 6 && password.length <= 8;
if(!hasMinLength){
    return {invalidPasswordLength : true}
}
if(!hasSpecialChar){
    return{ invalidPasswordSpecialChar : true}
}
if(!hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar && hasMinLength){
    return null
}
return {invalidPassword : true}
}