import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from './auth.service';
import { SignupRequest } from './auth.models';

@Component({
  selector: 'app-signup-material',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatSnackBarModule
  ],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <mat-card-header>
          <div class="auth-header">
            <mat-icon class="auth-icon">restaurant_menu</mat-icon>
            <mat-card-title>Create Account</mat-card-title>
            <mat-card-subtitle>Sign up to get started</mat-card-subtitle>
          </div>
        </mat-card-header>

        <mat-card-content>
          <form (ngSubmit)="onSubmit()" #signupForm="ngForm">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Username</mat-label>
              <mat-icon matPrefix>person</mat-icon>
              <input
                matInput
                type="text"
                name="username"
                [(ngModel)]="username"
                required
                minlength="3"
                maxlength="20"
                #usernameField="ngModel"
                placeholder="Choose a username"
              />
              <mat-error *ngIf="usernameField.hasError('required')">
                Username is required
              </mat-error>
              <mat-error *ngIf="usernameField.hasError('minlength')">
                Username must be at least 3 characters
              </mat-error>
              <mat-error *ngIf="usernameField.hasError('maxlength')">
                Username must be less than 20 characters
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <mat-icon matPrefix>email</mat-icon>
              <input
                matInput
                type="email"
                name="email"
                [(ngModel)]="email"
                required
                email
                #emailField="ngModel"
                placeholder="your.email@example.com"
              />
              <mat-error *ngIf="emailField.hasError('required')">
                Email is required
              </mat-error>
              <mat-error *ngIf="emailField.hasError('email')">
                Please enter a valid email
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <mat-icon matPrefix>lock</mat-icon>
              <input
                matInput
                [type]="hidePassword() ? 'password' : 'text'"
                name="password"
                [(ngModel)]="password"
                required
                minlength="6"
                maxlength="40"
                #passwordField="ngModel"
                placeholder="Create a password"
              />
              <button
                mat-icon-button
                matSuffix
                type="button"
                (click)="hidePassword.set(!hidePassword())"
                [attr.aria-label]="'Hide password'"
              >
                <mat-icon>{{ hidePassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
              <mat-error *ngIf="passwordField.hasError('required')">
                Password is required
              </mat-error>
              <mat-error *ngIf="passwordField.hasError('minlength')">
                Password must be at least 6 characters
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Confirm Password</mat-label>
              <mat-icon matPrefix>lock_outline</mat-icon>
              <input
                matInput
                [type]="hideConfirmPassword() ? 'password' : 'text'"
                name="confirmPassword"
                [(ngModel)]="confirmPassword"
                required
                #confirmPasswordField="ngModel"
                placeholder="Confirm your password"
              />
              <button
                mat-icon-button
                matSuffix
                type="button"
                (click)="hideConfirmPassword.set(!hideConfirmPassword())"
                [attr.aria-label]="'Hide password'"
              >
                <mat-icon>{{ hideConfirmPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
              <mat-error *ngIf="confirmPasswordField.touched && !passwordsMatch()">
                Passwords do not match
              </mat-error>
            </mat-form-field>

            <div class="success-message" *ngIf="successMessage()">
              <mat-icon>check_circle</mat-icon>
              <span>{{ successMessage() }}</span>
            </div>

            <div class="error-message" *ngIf="errorMessage()">
              <mat-icon>error</mat-icon>
              <span>{{ errorMessage() }}</span>
            </div>

            <button
              mat-raised-button
              color="primary"
              type="submit"
              class="full-width submit-button"
              [disabled]="signupForm.invalid || !passwordsMatch() || loading()"
            >
              <mat-spinner *ngIf="loading()" diameter="20"></mat-spinner>
              <span *ngIf="!loading()">Sign Up</span>
            </button>
          </form>
        </mat-card-content>

        <mat-card-actions>
          <div class="auth-footer">
            <p>
              Already have an account?
              <a href="#" (click)="switchToLogin($event)" class="link">Sign in</a>
            </p>
          </div>
        </mat-card-actions>
      </mat-card>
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
      font-family: Roboto, "Helvetica Neue", sans-serif;
    }

    .auth-card {
      width: 100%;
      max-width: 450px;
      padding: 20px;
    }

    .auth-header {
      text-align: center;
      width: 100%;
    }

    .auth-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #667eea;
      margin: 0 auto 16px;
      display: block;
    }

    mat-card-title {
      font-size: 28px;
      margin-bottom: 8px;
      text-align: center;
    }

    mat-card-subtitle {
      text-align: center;
      margin-bottom: 24px;
    }

    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }

    .submit-button {
      margin-top: 16px;
      height: 48px;
      font-size: 16px;
    }

    .error-message {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px;
      background-color: #ffebee;
      color: #c62828;
      border-radius: 4px;
      margin-bottom: 16px;
    }

    .error-message mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .success-message {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px;
      background-color: #e8f5e9;
      color: #2e7d32;
      border-radius: 4px;
      margin-bottom: 16px;
    }

    .success-message mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .auth-footer {
      text-align: center;
      width: 100%;
      margin-top: 16px;
    }

    .link {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
    }

    .link:hover {
      text-decoration: underline;
    }

    mat-spinner {
      display: inline-block;
      margin: 0 auto;
    }

    mat-card-header {
      display: block;
      padding-bottom: 16px;
    }

    mat-card-actions {
      padding-top: 16px;
      margin: 0;
    }
  `]
})
export class SignupMaterialComponent {
  @Output() switchToLoginEvent = new EventEmitter<void>();

  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly hidePassword = signal(true);
  readonly hideConfirmPassword = signal(true);

  constructor(
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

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
        this.successMessage.set('Account created successfully! Redirecting to login...');
        this.snackBar.open('Account created successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['success-snackbar']
        });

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
        this.snackBar.open(error.message, 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  switchToLogin(event: Event): void {
    event.preventDefault();
    this.switchToLoginEvent.emit();
  }
}
