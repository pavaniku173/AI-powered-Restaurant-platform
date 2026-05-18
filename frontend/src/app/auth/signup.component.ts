import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from './auth.service';
import { SignupRequest } from './auth.models';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <h2>Create Account</h2>
          <p>Sign up to get started</p>
        </div>

        <form (ngSubmit)="onSubmit()" #signupForm="ngForm">
          <div class="form-group">
            <label for="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              [(ngModel)]="username"
              required
              minlength="3"
              maxlength="20"
              #usernameField="ngModel"
              placeholder="Choose a username"
              [class.error]="usernameField.invalid && usernameField.touched"
            />
            <div class="error-message" *ngIf="usernameField.invalid && usernameField.touched">
              <span *ngIf="usernameField.errors?.['required']">Username is required</span>
              <span *ngIf="usernameField.errors?.['minlength']">Username must be at least 3 characters</span>
              <span *ngIf="usernameField.errors?.['maxlength']">Username must be less than 20 characters</span>
            </div>
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              [(ngModel)]="email"
              required
              email
              #emailField="ngModel"
              placeholder="your.email@example.com"
              [class.error]="emailField.invalid && emailField.touched"
            />
            <div class="error-message" *ngIf="emailField.invalid && emailField.touched">
              <span *ngIf="emailField.errors?.['required']">Email is required</span>
              <span *ngIf="emailField.errors?.['email']">Please enter a valid email</span>
            </div>
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              [(ngModel)]="password"
              required
              minlength="6"
              maxlength="40"
              #passwordField="ngModel"
              placeholder="Create a password"
              [class.error]="passwordField.invalid && passwordField.touched"
            />
            <div class="error-message" *ngIf="passwordField.invalid && passwordField.touched">
              <span *ngIf="passwordField.errors?.['required']">Password is required</span>
              <span *ngIf="passwordField.errors?.['minlength']">Password must be at least 6 characters</span>
              <span *ngIf="passwordField.errors?.['maxlength']">Password must be less than 40 characters</span>
            </div>
          </div>

          <div class="form-group">
            <label for="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              [(ngModel)]="confirmPassword"
              required
              #confirmPasswordField="ngModel"
              placeholder="Confirm your password"
              [class.error]="(confirmPasswordField.touched && !passwordsMatch()) || (confirmPasswordField.invalid && confirmPasswordField.touched)"
            />
            <div class="error-message" *ngIf="confirmPasswordField.touched && !passwordsMatch()">
              <span>Passwords do not match</span>
            </div>
          </div>

          <div class="success-message" *ngIf="successMessage()">
            <span>{{ successMessage() }}</span>
          </div>

          <div class="error-message" *ngIf="errorMessage()">
            <span>{{ errorMessage() }}</span>
          </div>

          <button
            type="submit"
            class="btn-primary"
            [disabled]="signupForm.invalid || !passwordsMatch() || loading()"
          >
            {{ loading() ? 'Creating account...' : 'Sign Up' }}
          </button>
        </form>

        <div class="auth-footer">
          <p>
            Already have an account?
            <a href="#" (click)="switchToLogin($event)">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }

    .auth-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 420px;
      padding: 40px;
    }

    .auth-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .auth-header h2 {
      margin: 0 0 8px 0;
      font-size: 28px;
      color: #333;
      font-weight: 600;
    }

    .auth-header p {
      margin: 0;
      color: #666;
      font-size: 14px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      color: #333;
      font-weight: 500;
      font-size: 14px;
    }

    .form-group input {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid #e1e8ed;
      border-radius: 8px;
      font-size: 14px;
      transition: all 0.3s ease;
      box-sizing: border-box;
    }

    .form-group input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .form-group input.error {
      border-color: #ef4444;
    }

    .error-message {
      margin-top: 8px;
      color: #ef4444;
      font-size: 13px;
      min-height: 18px;
    }

    .success-message {
      margin-top: 8px;
      margin-bottom: 16px;
      padding: 12px;
      background-color: #d1fae5;
      color: #065f46;
      border-radius: 8px;
      font-size: 14px;
      text-align: center;
    }

    .btn-primary {
      width: 100%;
      padding: 14px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 10px;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .auth-footer {
      margin-top: 24px;
      text-align: center;
      font-size: 14px;
      color: #666;
    }

    .auth-footer a {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
    }

    .auth-footer a:hover {
      text-decoration: underline;
    }
  `]
})
export class SignupComponent {
  @Output() switchToLoginEvent = new EventEmitter<void>();

  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  constructor(private authService: AuthService) {}

  passwordsMatch(): boolean {
    return this.password === this.confirmPassword;
  }

  onSubmit(): void {
    if (!this.username || !this.email || !this.password || !this.passwordsMatch()) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const request: SignupRequest = {
      username: this.username,
      email: this.email,
      password: this.password,
      roles: ['ROLE_USER']
    };

    this.authService.signup(request).subscribe({
      next: () => {
        this.loading.set(false);
        this.successMessage.set('Account created successfully! You can now sign in.');
        this.username = '';
        this.email = '';
        this.password = '';
        this.confirmPassword = '';

        setTimeout(() => {
          this.switchToLoginEvent.emit();
        }, 2000);
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMessage.set(error.message);
      }
    });
  }

  switchToLogin(event: Event): void {
    event.preventDefault();
    this.switchToLoginEvent.emit();
  }
}
