import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  email: string;
  name: string;
  role: 'ADMIN' | 'EMPLOYEE';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'currentUser';

  private users: (User & { password: string })[] = [
    {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      name: 'System Admin',
      role: 'ADMIN'
    },
    {
      email: 'employee@gmail.com',
      password: 'Employee@123',
      name: 'Rahul Sharma',
      role: 'EMPLOYEE'
    }
  ];

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {
    const found = this.users.find(
      u => u.email === email && u.password === password
    );

    if (found) {
      const userData: User = {
        email: found.email,
        name: found.name,
        role: found.role
      };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(userData));
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.router.navigate(['/login']);
  }

  getCurrentUser(): User | null {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getCurrentUser();
  }

  getRole(): string | null {
    const user = this.getCurrentUser();
    return user ? user.role : null;
  }
}