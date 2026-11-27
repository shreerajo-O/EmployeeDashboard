
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-topbar',
  standalone: false,
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.css']
})
export class TopbarComponent {

  @Input() isDarkMode = false;

  @Output() themeToggle = new EventEmitter<void>();
  @Output() menuToggle = new EventEmitter<void>();
  @Output() searchText = new EventEmitter<string>();

  searchQuery = '';

  constructor(public router: Router) {}

  get currentPage(): string {
    const path = this.router.url.split('?')[0];

    if (path === '/dashboard' || path === '/') return 'Overview';
    if (path === '/employees') return 'Employees';
    if (path === '/departments') return 'Departments';
    if (path === '/settings') return 'Settings';

    return 'Overview';
  }

  onSearchChange(): void {
    this.searchText.emit(this.searchQuery);
  }

  toggleMenu(): void {
    this.menuToggle.emit();
  }

  toggleTheme(): void {
    this.themeToggle.emit();
  }
}
