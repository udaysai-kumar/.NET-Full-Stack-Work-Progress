export type ExperienceType = 'Fresher' | 'Experienced';

export interface PersonalInformation {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  pin: string;
}

export interface EducationalInformation {
  qualification: string;
  specialization: string;
  college: string;
  graduationYear: number;
  percentage: number;
}

export interface ProfessionalInformation {
  jobRole: string;
  experienceType: ExperienceType;
  yearsExperience: number;
  previousCompany: string;
  expectedSalary: number;
  preferredLocation: string;
  noticePeriod: string;
}

export interface AccountInformation {
  username: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

export interface Skill {
  name: string;
  level: string;
}

export interface Project {
  title: string;
  technologies: string;
  description: string;
  githubUrl: string;
}

export interface ApplicationFormValue {
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  accountInformation: AccountInformation;
  skills: Skill[];
  projects: Project[];
}

/** Public alias used by feature components when referring to a submitted form value. */
export type JobApplication = ApplicationFormValue;

export interface StoredApplication extends Omit<ApplicationFormValue, 'accountInformation'> {
  id: number;
  accountInformation: Pick<AccountInformation, 'username' | 'terms'>;
}
