import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  username: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isUserLoggedin()) {
      this.router.navigate(['/login']);
      return;
    }
    this.username = this.authService.getLoggedinUser();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}