
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

import { Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

type ChartMode = 'department' | 'age';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {

  employees: Employee[] = [];

  loading = true;
  errorMessage = '';

  chartMode: ChartMode = 'department';

  private destroy$ = new Subject<void>();

  constructor(
    private employeeService: EmployeeService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.employeeService.employees$
      .pipe(takeUntil(this.destroy$))
      .subscribe(employees => {
        this.employees = employees;
      });

    this.loadDashboard();
  }

  loadDashboard(): void {

    this.loading = true;
    this.errorMessage = '';

    this.employeeService.getAllEmployees().subscribe({
      next: () => {
        this.loading = false;
      },
      error: error => {
        console.error('Dashboard loading error:', error);
        this.loading = false;
        this.errorMessage = 'Unable to load employee information.';
      }
    });
  }

  get totalEmployees(): number {
    return this.employees.length;
  }

  get totalDepartments(): number {
    return new Set(
      this.employees
        .map(e => e.dept?.trim())
        .filter(dept => !!dept)
    ).size;
  }

  get averageAge(): number {
    if (!this.employees.length) return 0;

    const totalAge = this.employees.reduce(
      (sum, employee) => sum + Number(employee.age || 0),
      0
    );

    return Math.round(totalAge / this.employees.length);
  }

  get recentEmployees(): Employee[] {
    return [...this.employees].slice(-5).reverse();
  }

  setChartMode(mode: ChartMode): void {
    this.chartMode = mode;
  }

  get chartData(): { label: string; count: number }[] {

    if (this.chartMode === 'department') {

      const departments: { [key: string]: number } = {};

      this.employees.forEach(employee => {
        const dept = employee.dept?.trim() || 'Unassigned';
        departments[dept] = (departments[dept] || 0) + 1;
      });

      return Object.entries(departments)
        .map(([label, count]) => ({ label, count }))
        .sort((a, b) => b.count - a.count);

    }

    const groups = [
      { label: 'Under 25', min: 0, max: 24 },
      { label: '25–34', min: 25, max: 34 },
      { label: '35–44', min: 35, max: 44 },
      { label: '45+', min: 45, max: Infinity }
    ];

    return groups.map(group => ({
      label: group.label,
      count: this.employees.filter(employee => {
        const age = Number(employee.age);
        return age >= group.min && age <= group.max;
      }).length
    }));
  }

  get chartBars() {
    const data = this.chartData;
    const maxCount = Math.max(...data.map(d => d.count), 1);

    return data.map((item, index) => {
      const height = (item.count / maxCount) * 150;

      return {
        ...item,
        x: 65 + index * (650 / Math.max(data.length, 1)),
        y: 185 - height,
        height,
        width: Math.min(54, 650 / Math.max(data.length, 1) * 0.48)
      };
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
