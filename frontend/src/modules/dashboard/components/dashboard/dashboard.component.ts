import { Component } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  userRole: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.userRole = this.authService.getUserRole() || '';
    
    // Redirect to appropriate dashboard
    this.redirectToRoleDashboard();
  }

  private redirectToRoleDashboard(): void {
    const role = this.userRole.toLowerCase();
    
    switch (role) {
      case 'admin':
        this.router.navigate(['/dashboard/admin']);
        break;
      case 'doctor':
        this.router.navigate(['/dashboard/doctor']);
        break;
      case 'nurse':
        this.router.navigate(['/dashboard/nurse']);
        break;
      default:
        this.router.navigate(['/dashboard/admin']);
    }
  }
}