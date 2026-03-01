import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { environment } from '../environment/environment';
import { Employee } from '../models/employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly baseUrl = `${environment.apiUrl}/employees`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Employee[]> {
    return this.http
      .get<Employee[]>(this.baseUrl)
      .pipe(catchError(this.handleError));
  }

  create(employee: Employee): Observable<Employee> {
    return this.http
      .post<Employee>(this.baseUrl, employee)
      .pipe(catchError(this.handleError));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.baseUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'An unexpected error occurred.';

    if (error.status === 0) {
      message = 'Unable to connect to the server. Please check your connection.';
    } else {
      message = `Server error: ${error.status} — ${error.message}`;
    }

    console.error('[EmployeeService]', message, error);
    return throwError(() => new Error(message));
  }
}