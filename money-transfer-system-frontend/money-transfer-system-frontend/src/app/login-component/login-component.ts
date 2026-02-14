import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-login-component',
  standalone: false,
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css']
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  showPassword: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    if (this.authService.isUserLoggedin()) {
      this.router.navigate(['/dashboard']);
    }
  }

  onLogin(): void {
    if (!this.username || !this.password) return;

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.authenticate(this.username, this.password).subscribe({
      next: () => {
        this.isLoading = false;
        console.log('Login success, navigating to dashboard...');
        this.router.navigate(['/dashboard']);   
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Login error:', err.status, err);
        if (err.status === 401) {
          this.errorMessage = 'Invalid username or password.';
        } else if (err.status === 0) {
          this.errorMessage = 'Cannot reach server. Is Spring Boot running on port 8484?';
        } else {
          this.errorMessage = `Login failed (${err.status}). Please try again.`;
        }
      }
    });
  }
}