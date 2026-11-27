
import { Component, EventEmitter, Output } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-add-employee-modal',
  standalone: false,
  templateUrl: './add-employee-modal.component.html',
  styleUrls: ['./add-employee-modal.component.css']
})
export class AddEmployeeModalComponent {

  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  employee: Employee = {
    name: '',
    dept: '',
    age: 18,
    salary: 0
  };

  loading = false;
  errorMessage = '';

  constructor(private employeeService: EmployeeService) {}

  closeModal(): void {
    if (!this.loading) {
      this.close.emit();
    }
  }

  addEmployee(): void {

    if (
      !this.employee.name.trim() ||
      !this.employee.dept.trim() ||
      this.employee.age < 18 ||
      this.employee.salary <= 0
    ) {
      this.errorMessage = 'Please enter valid employee details.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const newEmployee: Employee = {
      ...this.employee,
      name: this.employee.name.trim(),
      dept: this.employee.dept.trim()
    };

    this.employeeService.addEmployee(newEmployee).subscribe({

      next: () => {

        this.employeeService.refreshEmployees().subscribe({
          error: error => console.error('Employee refresh failed:', error)
        });

        this.loading = false;
        this.saved.emit();
        this.close.emit();
      },

      error: error => {
  console.error('Add employee error:', error);

  this.loading = false;

  if (error.status === 0) {
    this.errorMessage =
      'Cannot connect to the backend. Check Spring Boot and CORS settings.';
  } else if (typeof error.error === 'string') {
    this.errorMessage = error.error;
  } else {
    this.errorMessage =
      error.error?.message ||
      `Something went wrong. HTTP Status: ${error.status}`;
  }
}

    });
  }
}
