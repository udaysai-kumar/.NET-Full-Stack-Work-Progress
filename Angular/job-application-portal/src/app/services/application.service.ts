import { Injectable, signal } from '@angular/core';
import { ApplicationFormValue, StoredApplication } from '../models/application.model';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private readonly items = signal<StoredApplication[]>([]);
  private nextId = 1;

  getAllApplications(): readonly StoredApplication[] {
    return this.items();
  }

  getApplicationById(id: number): StoredApplication | undefined {
    return this.items().find((application) => application.id === id);
  }

  addApplication(application: ApplicationFormValue): StoredApplication {
    const { password: _password, confirmPassword: _confirmation, ...accountInformation } =
      application.accountInformation;
    const storedApplication: StoredApplication = {
      ...application,
      id: this.nextId++,
      accountInformation,
      skills: application.skills.map((skill) => ({ ...skill })),
      projects: application.projects.map((project) => ({ ...project })),
    };

    this.items.update((items) => [...items, storedApplication]);
    return storedApplication;
  }

  deleteApplication(id: number): void {
    this.items.update((items) => items.filter((application) => application.id !== id));
  }
}
