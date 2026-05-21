import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CheckboxModule } from 'primeng/checkbox';
import { PasswordModule } from 'primeng/password';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ButtonModule, InputTextModule, CheckboxModule, PasswordModule],
  templateUrl: './login.component.html',
  styles: []
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private notify = inject(NotificationService);

  email = '';
  password = '';

  rememberMe = false;
  errorMessage = '';

  loading = false;

  onSubmit() {
    this.errorMessage = '';
    
    if (!this.email || !this.password) {
      this.notify.error('Validation Error', 'Please enter your username and password.');
      return;
    }

    this.loading = true;
    
    // Trim whitespace to ensure clean submission to dummyjson
    const cleanUsername = this.email.trim();
    const cleanPassword = this.password.trim();
    
    this.authService.login(cleanUsername, cleanPassword).subscribe({
      next: () => {
        this.loading = false;
        this.notify.success('Welcome back!', `Successfully logged in as ${cleanUsername}`);
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        this.notify.error('Login Failed', 'Invalid credentials. Hint: use "emilys" and "emilyspass"');
      }
    });
  }
}
