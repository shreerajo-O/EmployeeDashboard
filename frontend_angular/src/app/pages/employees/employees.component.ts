
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employees',
  standalone: false,
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit, OnDestroy {

  employees: Employee[] = [];
  loading = true;
  errorMessage = '';
  searchQuery = '';

  private destroy$ = new Subject<void>();

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {

    this.employeeService.employees$
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.employees = data;
      });

    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.errorMessage = '';

    this.employeeService.getAllEmployees().subscribe({
      next: () => {
        this.loading = false;
      },
      error: error => {
        console.error(error);
        this.loading = false;
        this.errorMessage = 'Unable to load employee records.';
      }
    });
  }

  get filteredEmployees(): Employee[] {
    const query = this.searchQuery.trim().toLowerCase();

    if (!query) return this.employees;

    return this.employees.filter(employee =>
      employee.name.toLowerCase().includes(query) ||
      employee.dept.toLowerCase().includes(query)
    );
  }

  deleteEmployee(employee: Employee): void {

    if (!employee.id) return;

    if (!confirm(`Delete ${employee.name}?`)) return;

    this.employeeService.deleteEmployee(employee.id).subscribe({
      next: () => {
        this.loadEmployees();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Unable to delete this employee.';
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
