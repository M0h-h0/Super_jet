import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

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

  constructor(private http: HttpClient) {
    const savedRole = localStorage.getItem('userRole');
    const savedUser = localStorage.getItem('username');
    if (savedRole === 'admin') {
      this.isAdminSubject.next(true);
      this.currentUserSubject.next({ username: savedUser || 'Admin', role: 'admin' });
    } else if (savedRole === 'user') {
      this.currentUserSubject.next({ username: savedUser || 'User', role: 'user' });
    }
  }

  login(username: string, password: string): Observable<boolean> {
    console.log('AuthService.login called with:', { username, password });
    
    // Call Spring Boot backend API
    return this.http.post<any>('http://localhost:8095/api/login', { username, password })
      .pipe(
        map(response => {
          console.log('Backend response:', response);
          if (response.message === 'Login successful') {
            const role = response.role;
            this.isAdminSubject.next(role === 'ADMIN');
            this.currentUserSubject.next({ username, role: role.toLowerCase() as 'admin' | 'user' });
            localStorage.setItem('userRole', role.toLowerCase());
            localStorage.setItem('username', username);
            return true;
          } else {
            console.log('Login failed - invalid credentials');
            return false;
          }
        })
      );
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
