
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  @Input() isOpen = false;

  @Output() navigate = new EventEmitter<void>();

  constructor(public router: Router) {}

  menuItems = [
    {
      label: 'OVERVIEW',
      items: [
        {
          name: 'Dashboard',
          icon: 'layout-dashboard',
          route: '/dashboard'
        }
      ]
    },
    {
      label: 'PEOPLE',
      items: [
        {
          name: 'Employees',
          icon: 'users',
          route: '/employees'
        },
        {
          name: 'Departments',
          icon: 'building-2',
          route: '/departments'
        }
      ]
    },
    {
      label: 'PREFERENCES',
      items: [
        {
          name: 'Settings',
          icon: 'settings',
          route: '/settings'
        }
      ]
    }
  ];

  close(): void {
    this.navigate.emit();
  }
}
