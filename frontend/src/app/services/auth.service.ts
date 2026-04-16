import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  username: string;
  role: 'admin' | 'user';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAdminSubject = new BehaviorSubject<boolean>(false);
  isAdmin$ = this.isAdminSubject.asObservable();

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    const savedRole = localStorage.getItem('userRole');
    const savedUser = localStorage.getItem('username');
    if (savedRole === 'admin') {
      this.isAdminSubject.next(true);
      this.currentUserSubject.next({ username: savedUser || 'Admin', role: 'admin' });
    } else if (savedRole === 'user') {
      this.currentUserSubject.next({ username: savedUser || 'User', role: 'user' });
    }
  }

  login(password: string): boolean {
    if (password === 'admin123') {
      this.isAdminSubject.next(true);
      this.currentUserSubject.next({ username: 'Admin', role: 'admin' });
      localStorage.setItem('userRole', 'admin');
      localStorage.setItem('username', 'Admin');
      return true;
    } else if (password === 'user123') {
      this.isAdminSubject.next(false);
      this.currentUserSubject.next({ username: 'Passenger', role: 'user' });
      localStorage.setItem('userRole', 'user');
      localStorage.setItem('username', 'Passenger');
      return true;
    }
    return false;
  }

  logout(): void {
    this.isAdminSubject.next(false);
    this.currentUserSubject.next(null);
    localStorage.removeItem('userRole');
    localStorage.removeItem('username');
  }

  get isAdmin(): boolean {
    return this.isAdminSubject.value;
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }
}
