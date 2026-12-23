import { ApplicationFormValue } from '../models/application.model';
import { ApplicationService } from './application.service';

const applicant: ApplicationFormValue = {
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
    college: 'Example Institute',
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
  projects: [],
};

describe('ApplicationService', () => {
  it('stores applications without either password and supports lookup and deletion', () => {
    const service = new ApplicationService();

    const stored = service.addApplication(applicant);
    expect(stored.id).toBe(1);
    expect(stored.accountInformation).toEqual({ username: 'developer_01', terms: true });
    expect('password' in stored.accountInformation).toBe(false);
    expect('confirmPassword' in stored.accountInformation).toBe(false);
    expect(service.getApplicationById(stored.id)).toBe(stored);

    service.deleteApplication(stored.id);
    expect(service.getAllApplications()).toEqual([]);
  });
});
