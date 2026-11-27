
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-main-layout',
  standalone: false,
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent {

  sidebarOpen = false;
  isDarkMode = false;
  showAddEmployeeModal = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private employeeService: EmployeeService
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.isDarkMode =
        localStorage.getItem('terrain-theme') === 'dark';

      this.applyTheme();
    }
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar(): void {
    this.sidebarOpen = false;
  }

  openAddEmployeeModal(): void {
    this.showAddEmployeeModal = true;
  }

  closeAddEmployeeModal(): void {
    this.showAddEmployeeModal = false;
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(
        'terrain-theme',
        this.isDarkMode ? 'dark' : 'light'
      );

      this.applyTheme();
    }
  }

  private applyTheme(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.body.classList.toggle(
        'dark-theme',
        this.isDarkMode
      );
    }
  }
}
