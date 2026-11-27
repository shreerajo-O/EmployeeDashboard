
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { LucideAngularModule } from 'lucide-angular';

import {
  LayoutDashboard,
  Users,
  UserPlus,
  Building2,
  Settings,
  Search,
  Sun,
  Moon,
  Menu,
  Plus,
  ChevronDown,
  CalendarDays,
  ArrowRight,
  X,
  Trash2
} from 'lucide-angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { TopbarComponent } from './layout/topbar/topbar.component';
import { AddEmployeeModalComponent } from './layout/add-employee-modal/add-employee-modal.component';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EmployeesComponent } from './pages/employees/employees.component';
import { DepartmentsComponent } from './pages/departments/departments.component';
import { SettingsComponent } from './pages/settings/settings.component';

@NgModule({
  declarations: [
    AppComponent,
    MainLayoutComponent,
    SidebarComponent,
    TopbarComponent,
    AddEmployeeModalComponent,
    DashboardComponent,
    EmployeesComponent,
    DepartmentsComponent,
    SettingsComponent
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,

    LucideAngularModule.pick({
      LayoutDashboard,
      Users,
      UserPlus,
      Building2,
      Settings,
      Search,
      Sun,
      Moon,
      Menu,
      Plus,
      ChevronDown,
      CalendarDays,
      ArrowRight,
      X,
      Trash2
    })
  ],

  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
