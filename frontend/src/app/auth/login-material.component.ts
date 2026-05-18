import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from './auth.service';
import { LoginRequest } from './auth.models';

@Component({
  selector: 'app-login-material',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <mat-card-header>
          <div class="auth-header">
            <mat-icon class="auth-icon">restaurant</mat-icon>
            <mat-card-title>Welcome Back</mat-card-title>
            <mat-card-subtitle>Sign in to your account</mat-card-subtitle>
          </div>
        </mat-card-header>

        <mat-card-content>
          <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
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
                #usernameField="ngModel"
                placeholder="Enter your username"
              />
              <mat-error *ngIf="usernameField.hasError('required')">
                Username is required
              </mat-error>
              <mat-error *ngIf="usernameField.hasError('minlength')">
                Username must be at least 3 characters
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
                #passwordField="ngModel"
                placeholder="Enter your password"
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

            <div class="error-message" *ngIf="errorMessage()">
              <mat-icon>error</mat-icon>
              <span>{{ errorMessage() }}</span>
            </div>

            <button
              mat-raised-button
              color="primary"
              type="submit"
              class="full-width submit-button"
              [disabled]="loginForm.invalid || loading()"
            >
              <mat-spinner *ngIf="loading()" diameter="20"></mat-spinner>
              <span *ngIf="!loading()">Sign In</span>
            </button>
          </form>
        </mat-card-content>

        <mat-card-actions>
          <div class="auth-footer">
            <p>
              Don't have an account?
              <a href="#" (click)="switchToSignup($event)" class="link">Sign up</a>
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
export class LoginMaterialComponent {
  @Output() switchToSignupEvent = new EventEmitter<void>();
  @Output() loginSuccess = new EventEmitter<void>();

  username = '';
  password = '';
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly hidePassword = signal(true);

  constructor(private authService: AuthService) {}

  onSubmit(): void {
    if (!this.username || !this.password) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    const request: LoginRequest = {
      username: this.username,
      password: this.password
    };

    this.authService.login(request).subscribe({
      next: () => {
        this.loading.set(false);
        this.loginSuccess.emit();
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMessage.set(error.message);
      }
    });
  }

  switchToSignup(event: Event): void {
    event.preventDefault();
    this.switchToSignupEvent.emit();
  }
}
