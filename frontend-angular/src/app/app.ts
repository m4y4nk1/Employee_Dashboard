import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { EmployeeDashboardComponent } from './components/employee-dashboard/employee-dashboard.component';
import { UploadAssignmentComponent } from './components/upload-assignment/upload-assignment.component';
import { ClassCommentsComponent } from './components/class-comments/class-comments.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    EmployeeDashboardComponent,
    UploadAssignmentComponent,
    ClassCommentsComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
