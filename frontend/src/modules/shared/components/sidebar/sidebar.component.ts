import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  userRole: string = '';

  navigationItems = [
    { icon: 'home', label: 'Dashboard', path: '/dashboard' },
    { icon: 'users', label: 'Patients', path: '/patients' },
    { icon: 'building', label: 'Wards', path: '/wards' },
    { icon: 'calendar', label: 'Appointments', path: '/appointments' },
    { icon: 'pills', label: 'Prescriptions', path: '/prescriptions' },
    { icon: 'package', label: 'Consumables', path: '/consumables' },
    { icon: 'clipboard-list', label: 'Admissions', path: '/admissions' },
  ];

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    this.userRole = this.authService.getUserRole() || '';
  }

  isActive(path: string): boolean {
    return this.router.url === path || this.router.url.startsWith(path + '/');
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }

  getIconClass(icon: string): string {
    return `icon-${icon}`;
  }

  canAccessItem(item: any): boolean {
    // Implement role-based access control for menu items
    return true;
  }
}