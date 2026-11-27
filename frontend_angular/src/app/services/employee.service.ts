
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl = 'http://localhost:8080/employees';

  private employeeSubject = new BehaviorSubject<Employee[]>([]);
  employees$ = this.employeeSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/all`).pipe(
      tap(employees => this.employeeSubject.next(employees))
    );
  }

  refreshEmployees(): Observable<Employee[]> {
    return this.getAllEmployees();
  }

  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

  addEmployee(employee: Employee): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/add`,
      employee,
      { responseType: 'text' }
    );
  }

  updateEmployee(id: number, employee: Employee): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/update/${id}`,
      employee,
      { responseType: 'text' }
    );
  }

  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/delete/${id}`,
      { responseType: 'text' }
    );
  }
}
