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
    <div class="login-container">
      <div class="glass-card">
        <div class="logo">
          <span class="logo-icon">✈️</span>
          <span class="logo-text">Jet<span>Travel</span></span>
        </div>
        <h2>Admin Dashboard</h2>
        <p>Please enter your credentials to manage the system</p>
        
        <form (ngSubmit)="onLogin()" #loginForm="ngForm">
          <div class="form-group">
            <label>Access Password</label>
            <input 
              type="password" 
              [(ngModel)]="password" 
              name="password" 
              placeholder="admin123 or user123" 
              required
            >
          </div>
          <p class="hint">Use <b>admin123</b> for full access or <b>user123</b> for booking only</p>
          <p class="error" *ngIf="error">{{ error }}</p>
          <button type="submit" class="login-btn" [disabled]="!loginForm.form.valid">
            Enter Dashboard
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      color: white;
      font-family: 'Inter', sans-serif;
    }
    .glass-card {
      width: 100%;
      max-width: 400px;
      padding: 3rem;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border-radius: 24px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
      text-align: center;
    }
    .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-bottom: 2rem;
    }
    .logo-icon { font-size: 2.5rem; }
    .logo-text {
      font-size: 1.8rem;
      font-weight: 800;
      letter-spacing: -1px;
    }
    .logo-text span { color: #38bdf8; }
    h2 { font-size: 1.5rem; margin-bottom: 0.5rem; }
    p { color: #94a3b8; margin-bottom: 2rem; }
    .form-group {
      text-align: left;
      margin-bottom: 1.5rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.875rem;
      color: #cbd5e1;
    }
    input {
      width: 100%;
      padding: 0.75rem 1rem;
      background: rgba(0, 0, 0, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      color: white;
      outline: none;
      transition: all 0.3s ease;
    }
    input:focus {
      border-color: #38bdf8;
      box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.2);
    }
    .login-btn {
      width: 100%;
      padding: 0.75rem;
      background: #38bdf8;
      color: #0f172a;
      border: none;
      border-radius: 12px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .login-btn:hover {
      background: #30ade1;
      transform: translateY(-2px);
    }
    .login-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .error {
      color: #ef4444;
      font-size: 0.875rem;
      margin-bottom: 1rem;
    }
  `]
})
export class LoginComponent {
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin(): void {
    if (this.authService.login(this.password)) {
      this.router.navigate(['/route']);
    } else {
      this.error = 'Invalid password';
    }
  }
}
