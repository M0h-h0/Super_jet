import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-wrapper">
      <!-- Left side (Visuals) -->
      <div class="left-panel">
        <div class="blob dark-slate"></div>
        <div class="blob orange"></div>
        <div class="illustration">
          <h1>Jet Travel</h1>
          <p>Book your journeys easily!</p>
        </div>
      </div>
      
      <!-- Right side (Form) -->
      <div class="right-panel">
        <div class="form-container">
          <div class="logo">
            <span class="logo-icon">🏢</span>
            <h2>Login</h2>
          </div>
          
          <form (ngSubmit)="onLogin()" #loginForm="ngForm">
            <div class="form-group">
              <span class="input-icon">👤</span>
              <input 
                type="text" 
                [(ngModel)]="username" 
                name="username" 
                placeholder="Full Name" 
                required
              >
            </div>
            <div class="form-group">
              <span class="input-icon">🔒</span>
              <input 
                type="password" 
                [(ngModel)]="password" 
                name="password" 
                placeholder="Password" 
                required
              >
            </div>
            
            <p class="error" *ngIf="error">{{ error }}</p>
            <div class="forgot-pwd">
              <a href="#">Forgot Password?</a>
            </div>
            
            <button type="submit" class="login-btn" [disabled]="!loginForm.form.valid">
              Log In
            </button>
          </form>
          
          <p class="register-link">
            New to JetTravel? <a href="#">Register</a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      display: flex;
      height: 100vh;
      width: 100%;
      background-color: #f3f4f6;
    }
    
    /* Left Panel */
    .left-panel {
      flex: 1;
      position: relative;
      overflow: hidden;
      display: none;
      background: white;
    }
    @media (min-width: 768px) {
      .left-panel {
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
    .blob.dark-slate {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: 100%;
      background-color: #1e293b;
      clip-path: ellipse(80% 70% at 20% 50%);
    }
    .blob.orange {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      left: 0;
      width: 80%;
      height: 60%;
      background-color: #ff6b00;
      clip-path: ellipse(60% 60% at 30% 50%);
      opacity: 0.9;
    }
    .illustration {
      position: relative;
      z-index: 10;
      color: white;
      text-align: center;
    }
    .illustration h1 {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 0.5rem;
    }

    /* Right Panel */
    .right-panel {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: white;
    }
    .form-container {
      width: 100%;
      max-width: 400px;
      padding: 2rem;
      text-align: center;
    }
    .logo {
      margin-bottom: 2rem;
    }
    .logo-icon {
      font-size: 3rem;
    }
    .logo h2 {
      font-size: 2rem;
      color: #1f2937;
      margin-top: 0.5rem;
    }

    .form-group {
      position: relative;
      margin-bottom: 1.5rem;
    }
    .input-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #9ca3af;
    }
    input {
      width: 100%;
      padding: 1rem 1rem 1rem 3rem;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      font-size: 1rem;
      outline: none;
      transition: all 0.3s;
      background: #fafafa;
      color: #1f2937;
    }
    input:focus {
      border-color: #ff6b00;
      background: #fff;
    }
    
    .forgot-pwd {
      text-align: right;
      margin-bottom: 1.5rem;
    }
    .forgot-pwd a {
      color: #ff6b00;
      text-decoration: none;
      font-size: 0.875rem;
    }
    .login-btn {
      width: 100%;
      padding: 1rem;
      background-color: #ff6b00;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.3s;
      margin-bottom: 1.5rem;
    }
    .login-btn:hover {
      background-color: #e05a00;
    }
    .login-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    .register-link {
      color: #6b7280;
      font-size: 0.9rem;
    }
    .register-link a {
      color: #ff6b00;
      text-decoration: none;
      font-weight: 600;
    }
    .error {
      color: #ef4444;
      font-size: 0.875rem;
      margin-bottom: 1rem;
      text-align: left;
    }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin(): void {
    console.log('Login attempt:', { username: this.username, password: this.password });
    this.error = '';
    
    if (!this.username || !this.password) {
      this.error = 'Please enter username and password';
      console.log('Missing username or password');
      return;
    }
    
    console.log('Calling authService.login...');
    const loginResult = this.authService.login(this.username, this.password);
    console.log('Login result:', loginResult);
    
    if (loginResult) {
      console.log('Login successful, navigating to /trip');
      this.router.navigate(['/trip']);
    } else {
      console.log('Login failed');
      this.error = 'Invalid password';
    }
  }
}
