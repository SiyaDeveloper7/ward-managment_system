import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  stats = [
    {
      title: 'Total Patients',
      value: '2,847',
      change: '+12.5%',
      isPositive: true,
      icon: 'users',
      color: 'primary'
    },
    {
      title: 'Active Doctors',
      value: '156',
      change: '+3.2%',
      isPositive: true,
      icon: 'medical',
      color: 'secondary'
    },
    {
      title: 'Ward Occupancy',
      value: '78%',
      change: '-2.1%',
      isPositive: false,
      icon: 'building',
      color: 'accent'
    },
    {
      title: 'Daily Appointments',
      value: '432',
      change: '+8.7%',
      isPositive: true,
      icon: 'calendar',
      color: 'warning'
    }
  ];

  recentActivities = [
    {
      type: 'appointment',
      title: 'New appointment scheduled',
      description: 'John Doe with Dr. Sarah Johnson',
      time: '5 minutes ago',
      icon: 'calendar'
    },
    {
      type: 'admission',
      title: 'Patient admitted',
      description: 'Jane Smith to ICU Ward',
      time: '15 minutes ago',
      icon: 'bed'
    },
    {
      type: 'prescription',
      title: 'Prescription created',
      description: 'Dr. Michael Brown prescribed medication',
      time: '30 minutes ago',
      icon: 'pills'
    },
    {
      type: 'discharge',
      title: 'Patient discharged',
      description: 'Robert Wilson left General Ward A',
      time: '1 hour ago',
      icon: 'check'
    }
  ];

  upcomingAppointments = [
    {
      id: 1,
      patientName: 'Alice Thompson',
      doctorName: 'Dr. Sarah Johnson',
      time: '09:00 AM',
      type: 'Check-up'
    },
    {
      id: 2,
      patientName: 'Bob Martinez',
      doctorName: 'Dr. Michael Brown',
      time: '10:30 AM',
      type: 'Follow-up'
    },
    {
      id: 3,
      patientName: 'Carol Davis',
      doctorName: 'Dr. Emily Chen',
      time: '11:00 AM',
      type: 'Consultation'
    },
    {
      id: 4,
      patientName: 'David Wilson',
      doctorName: 'Dr. Sarah Johnson',
      time: '02:00 PM',
      type: 'Review'
    }
  ];

  wardStatus = [
    {
      name: 'ICU East',
      type: 'ICU',
      totalBeds: 10,
      occupiedBeds: 8,
      occupancy: 80
    },
    {
      name: 'General Ward A',
      type: 'GENERAL',
      totalBeds: 20,
      occupiedBeds: 15,
      occupancy: 75
    },
    {
      name: 'General Ward B',
      type: 'GENERAL',
      totalBeds: 20,
      occupiedBeds: 12,
      occupancy: 60
    },
    {
      name: 'Pediatric Ward',
      type: 'PEDIATRIC',
      totalBeds: 15,
      occupiedBeds: 11,
      occupancy: 73
    }
  ];

  constructor() {}

  ngOnInit(): void {
    // Load dashboard data
  }

  getIconPath(icon: string): string {
    // Return SVG path for icons
    return '';
  }

  getIconSvg(icon: string): string {
    const icons: { [key: string]: string } = {
      users: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>',
      medical: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>',
      building: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>',
      calendar: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>',
      bed: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>',
      pills: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>',
      check: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>'
    };
    return icons[icon] || icons.users;
  }
}