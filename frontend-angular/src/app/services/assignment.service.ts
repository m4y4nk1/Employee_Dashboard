import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { environment } from '../environment/environment';
import { Assignment } from '../models/assignment.model';

@Injectable({ providedIn: 'root' })
export class AssignmentService {
  private readonly baseUrl = `${environment.apiUrl}/assignments`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Assignment[]> {
    return this.http
      .get<Assignment[]>(this.baseUrl)
      .pipe(catchError(this.handleError));
  }

  upload(
    uploaderId: number,
    title: string,
    description: string,
    file: File
  ): Observable<Assignment> {
    const formData = new FormData();
    formData.append('uploaderId', String(uploaderId));
    formData.append('title', title);
    formData.append('description', description);
    formData.append('file', file);

    return this.http
      .post<Assignment>(`${this.baseUrl}/upload`, formData)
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

    console.error('[AssignmentService]', message, error);
    return throwError(() => new Error(message));
  }
}