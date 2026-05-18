import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginMaterialComponent } from './login-material.component';
import { SignupMaterialComponent } from './signup-material.component';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, LoginMaterialComponent, SignupMaterialComponent],
  template: `
    <app-login-material
      *ngIf="showLogin()"
      (switchToSignupEvent)="showLogin.set(false)"
      (loginSuccess)="onLoginSuccess()"
    ></app-login-material>
    <app-signup-material
      *ngIf="!showLogin()"
      (switchToLoginEvent)="showLogin.set(true)"
    ></app-signup-material>
  `
})
export class AuthComponent {
  readonly showLogin = signal(true);

  onLoginSuccess(): void {
    window.location.reload();
  }
}
