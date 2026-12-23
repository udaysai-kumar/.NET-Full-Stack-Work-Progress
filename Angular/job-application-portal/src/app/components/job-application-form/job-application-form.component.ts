import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { ApplicationService } from '../../services/application.service';
import { ApplicationFormValue, ExperienceType } from '../../models/application.model';
import {
  emailDomainValidator,
  minimumAgeValidator,
  nameValidator,
  passwordMatchValidator,
  passwordStrengthValidator,
  uniqueSkillNamesValidator,
  usernameValidator,
} from '../../validators/custom.validators';

type SkillGroup = FormGroup<{
  name: FormControl<string>;
  level: FormControl<string>;
}>;

type ProjectGroup = FormGroup<{
  title: FormControl<string>;
  technologies: FormControl<string>;
  description: FormControl<string>;
  githubUrl: FormControl<string>;
}>;

const SAMPLE_APPLICATION: ApplicationFormValue = {
  personalInformation: {
    fullName: 'Alex Morgan',
    email: 'applicant@gmail.com',
    phone: '9876543210',
    dob: '1995-05-15',
    gender: 'Prefer not to say',
    address: '24 Example Road, Central District',
    city: 'Bengaluru',
    pin: '560001',
  },
  educationalInformation: {
    qualification: 'B.Tech',
    specialization: 'Computer Science',
    college: 'Example Institute of Technology',
    graduationYear: 2018,
    percentage: 82,
  },
  professionalInformation: {
    jobRole: 'Full Stack Developer',
    experienceType: 'Experienced',
    yearsExperience: 5,
    previousCompany: 'Example Technologies',
    expectedSalary: 85000,
    preferredLocation: 'Bengaluru',
    noticePeriod: '30 days',
  },
  accountInformation: {
    username: 'developer_01',
    password: 'Job@123',
    confirmPassword: 'Job@123',
    terms: true,
  },
  skills: [{ name: 'Angular', level: 'Advanced' }],
  projects: [
    {
      title: 'Portfolio application',
      technologies: 'Angular, TypeScript',
      description: 'A responsive portfolio and project showcase for a software developer.',
      githubUrl: 'https://github.com/example/portfolio',
    },
  ],
};

@Component({
  selector: 'app-job-application-form',
  imports: [ReactiveFormsModule],
  templateUrl: './job-application-form.component.html',
  styleUrl: './job-application-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobApplicationFormComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly applicationService = inject(ApplicationService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly submitted = signal(false);
  readonly currentYear = new Date().getFullYear();
  readonly qualifications = ['B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'];
  readonly roles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer',
  ];
  readonly skillLevels = ['Beginner', 'Intermediate', 'Advanced'];

  readonly form = this.fb.group({
    personalInformation: this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3), nameValidator]],
      email: [
        '',
        [
          Validators.required,
          Validators.email,
          emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com']),
        ],
      ],
      phone: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10), Validators.pattern(/^\d{10}$/)]],
      dob: ['', [Validators.required, minimumAgeValidator(18)]],
      gender: ['', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]],
      city: ['', Validators.required],
      pin: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6), Validators.pattern(/^\d{6}$/)]],
    }),
    educationalInformation: this.fb.group({
      qualification: ['', Validators.required],
      specialization: ['', Validators.required],
      college: ['', Validators.required],
      graduationYear: [
        this.currentYear,
        [Validators.required, Validators.min(1900), Validators.max(this.currentYear)],
      ],
      percentage: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
    }),
    professionalInformation: this.fb.group({
      jobRole: ['', Validators.required],
      experienceType: this.fb.control<ExperienceType>('Fresher', Validators.required),
      yearsExperience: [0],
      previousCompany: [''],
      expectedSalary: [15000, [Validators.required, Validators.min(15000)]],
      preferredLocation: ['', Validators.required],
      noticePeriod: [''],
    }),
    accountInformation: this.fb.group(
      {
        username: ['', [Validators.required, Validators.minLength(5), usernameValidator]],
        password: ['', [Validators.required, passwordStrengthValidator]],
        confirmPassword: ['', Validators.required],
        terms: [false, Validators.requiredTrue],
      },
      { validators: passwordMatchValidator },
    ),
    skills: this.fb.array<SkillGroup>([this.createSkillGroup()], {
      validators: uniqueSkillNamesValidator,
    }),
    projects: this.fb.array<ProjectGroup>([]),
  });

  constructor() {
    this.experienceType.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((type) => this.updateExperienceValidators(type));
  }

  get personalInformation() {
    return this.form.controls.personalInformation;
  }

  get educationalInformation() {
    return this.form.controls.educationalInformation;
  }

  get professionalInformation() {
    return this.form.controls.professionalInformation;
  }

  get accountInformation() {
    return this.form.controls.accountInformation;
  }

  get experienceType(): FormControl<ExperienceType> {
    return this.professionalInformation.controls.experienceType;
  }

  get skills(): FormArray<SkillGroup> {
    return this.form.controls.skills;
  }

  get projects(): FormArray<ProjectGroup> {
    return this.form.controls.projects;
  }

  control(path: string): AbstractControl | null {
    return this.form.get(path);
  }

  showError(path: string): boolean {
    const control = this.control(path);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  showValid(path: string): boolean {
    const control = this.control(path);
    return !!control && control.valid && (control.touched || control.dirty);
  }

  addSkill(): void {
    if (this.skills.length < 10) {
      this.skills.push(this.createSkillGroup());
    }
  }

  removeSkill(index: number): void {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  addProject(): void {
    this.projects.push(this.createProjectGroup());
  }

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  loadSampleApplication(): void {
    this.skills.clear();
    SAMPLE_APPLICATION.skills.forEach(() => this.skills.push(this.createSkillGroup()));
    this.projects.clear();
    SAMPLE_APPLICATION.projects.forEach(() => this.projects.push(this.createProjectGroup()));
    this.form.setValue(SAMPLE_APPLICATION);
    this.submitted.set(false);
  }

  patchSampleContact(): void {
    this.personalInformation.patchValue({
      email: 'applicant@outlook.com',
      city: 'Hyderabad',
    });
  }

  resetForm(): void {
    this.form.reset();
    this.skills.clear();
    this.skills.push(this.createSkillGroup());
    this.projects.clear();
    this.experienceType.setValue('Fresher');
    this.updateExperienceValidators('Fresher');
    this.submitted.set(false);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const application = this.form.getRawValue();
    this.applicationService.addApplication(application);
    this.submitted.set(true);
    void this.router.navigate(['/home']);
  }

  private createSkillGroup(): SkillGroup {
    return this.fb.group({
      name: ['', Validators.required],
      level: ['Beginner', Validators.required],
    });
  }

  private createProjectGroup(): ProjectGroup {
    return this.fb.group({
      title: ['', Validators.required],
      technologies: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(20)]],
      githubUrl: [
        '',
        Validators.pattern(/^https?:\/\/(www\.)?github\.com\/[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)?\/?$/),
      ],
    });
  }

  private updateExperienceValidators(type: ExperienceType): void {
    const experienced = type === 'Experienced';
    const { yearsExperience, previousCompany, noticePeriod } = this.professionalInformation.controls;

    yearsExperience.setValidators(experienced ? [Validators.required, Validators.min(1)] : []);
    previousCompany.setValidators(experienced ? [Validators.required] : []);
    noticePeriod.setValidators(experienced ? [Validators.required] : []);

    yearsExperience.updateValueAndValidity();
    previousCompany.updateValueAndValidity();
    noticePeriod.updateValueAndValidity();
  }
}
