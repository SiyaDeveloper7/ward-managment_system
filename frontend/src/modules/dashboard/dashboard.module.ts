import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared.module';

// Components
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { DoctorDashboardComponent } from './components/doctor-dashboard/doctor-dashboard.component';
import { NurseDashboardComponent } from './components/nurse-dashboard/nurse-dashboard.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      { path: '', component: AdminDashboardComponent }, // Default
      { path: 'admin', component: AdminDashboardComponent },
      { path: 'doctor', component: DoctorDashboardComponent },
      { path: 'nurse', component: NurseDashboardComponent }
    ]
  }
];

@NgModule({
  declarations: [
    DashboardComponent,
    AdminDashboardComponent,
    DoctorDashboardComponent,
    NurseDashboardComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class DashboardModule { }