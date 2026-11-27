
import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

interface Department {
  name: string;
  employeeCount: number;
}

@Component({
  selector: 'app-departments',
  standalone: false,
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.css'
})
export class DepartmentsComponent implements OnInit {

  employees: Employee[] = [];
  departments: Department[] = [];

  loading = true;
  errorMessage = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.loading = true;
    this.errorMessage = '';

    this.employeeService.getAllEmployees().subscribe({
      next: (data) => {
        this.employees = data || [];
        this.calculateDepartments();
        this.loading = false;
      },
      error: (error) => {
        console.error('Department loading error:', error);
        this.errorMessage = 'Unable to load department information.';
        this.loading = false;
      }
    });
  }

  calculateDepartments(): void {
    const departmentMap = new Map<string, Department>();

    this.employees.forEach(employee => {
      const name = employee.dept?.trim();

      if (!name) return;

      const key = name.toLowerCase();

      if (departmentMap.has(key)) {
        departmentMap.get(key)!.employeeCount++;
      } else {
        departmentMap.set(key, {
          name: name,
          employeeCount: 1
        });
      }
    });

    this.departments = Array.from(departmentMap.values())
      .sort((a, b) => b.employeeCount - a.employeeCount);
  }

  get totalEmployees(): number {
    return this.employees.length;
  }

  get totalDepartments(): number {
    return this.departments.length;
  }

  get largestDepartment(): Department | null {
    return this.departments.length > 0
      ? this.departments[0]
      : null;
  }

  get averageTeamSize(): number {
    return this.totalDepartments > 0
      ? Math.round(this.totalEmployees / this.totalDepartments)
      : 0;
  }

  getPercentage(count: number): number {
    return this.totalEmployees > 0
      ? (count / this.totalEmployees) * 100
      : 0;
  }
}
