import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { environment } from '../environment/environment';
import { Comment } from '../models/comment.model';

@Injectable({ providedIn: 'root' })
export class CommentService {
  private readonly baseUrl = `${environment.apiUrl}/comments`;

  constructor(private readonly http: HttpClient) {}

  getByAssignment(assignmentId: number): Observable<Comment[]> {
    return this.http
      .get<Comment[]>(`${this.baseUrl}/assignment/${assignmentId}`)
      .pipe(catchError(this.handleError));
  }

  add(assignmentId: number, comment: Comment): Observable<Comment> {
    return this.http
      .post<Comment>(`${this.baseUrl}/${assignmentId}`, comment)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'An unexpected error occurred.';

    if (error.status === 0) {
      message = 'Unable to connect to the server. Please check your connection.';
    } else {
      message = `Server error: ${error.status} — ${error.message}`;
    }

    console.error('[CommentService]', message, error);
    return throwError(() => new Error(message));
  }
}