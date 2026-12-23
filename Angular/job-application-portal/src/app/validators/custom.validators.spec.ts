import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import {
  emailDomainValidator,
  minimumAgeValidator,
  nameValidator,
  passwordMatchValidator,
  passwordStrengthValidator,
  uniqueSkillNamesValidator,
  usernameValidator,
} from './custom.validators';

describe('custom validators', () => {
  it('accepts alphabetic names with spaces and rejects whitespace-only or numeric names', () => {
    expect(nameValidator(new FormControl('Alex Morgan'))).toBeNull();
    expect(nameValidator(new FormControl('   '))).toEqual({ name: true });
    expect(nameValidator(new FormControl('Alex2'))).toEqual({ name: true });
  });

  it('accepts only configured email domains', () => {
    const validator = emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com']);

    expect(validator(new FormControl('applicant@gmail.com'))).toBeNull();
    expect(validator(new FormControl('applicant@EXAMPLE.com'))).toEqual({ emailDomain: true });
  });

  it('reports individual password strength failures', () => {
    expect(passwordStrengthValidator(new FormControl('Job@123'))).toBeNull();
    expect(passwordStrengthValidator(new FormControl('JOB@123'))).toEqual({ lowercase: true });
    expect(passwordStrengthValidator(new FormControl('Job 123'))).toEqual({
      special: true,
      whitespace: true,
    });
  });

  it('matches passwords at the group level', () => {
    const group = new FormGroup(
      {
        password: new FormControl('Job@123'),
        confirmPassword: new FormControl('Job@123'),
      },
      { validators: passwordMatchValidator },
    );

    expect(group.valid).toBe(true);
    group.controls.confirmPassword.setValue('Different@123');
    expect(group.errors).toEqual({ passwordMismatch: true });
  });

  it('rejects applicants under the minimum age and future birth dates', () => {
    const validator = minimumAgeValidator(18);
    expect(validator(new FormControl('1990-01-01'))).toBeNull();

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const futureDate = [
      tomorrow.getFullYear(),
      String(tomorrow.getMonth() + 1).padStart(2, '0'),
      String(tomorrow.getDate()).padStart(2, '0'),
    ].join('-');
    expect(validator(new FormControl(futureDate))).toEqual({ minimumAge: true });
  });

  it('requires usernames to start with a letter and contain only allowed characters', () => {
    expect(usernameValidator(new FormControl('developer_01'))).toBeNull();
    expect(usernameValidator(new FormControl('123john'))).toEqual({ username: true });
    expect(usernameValidator(new FormControl('john doe'))).toEqual({ username: true });
  });

  it('detects skill names that duplicate after trimming and case normalization', () => {
    const skills = new FormArray([
      new FormGroup({ name: new FormControl('Angular', Validators.required) }),
      new FormGroup({ name: new FormControl(' angular ', Validators.required) }),
    ]);

    expect(uniqueSkillNamesValidator(skills)).toEqual({ duplicateSkillNames: true });
  });
});
