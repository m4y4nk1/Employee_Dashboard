import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs/operators';

import { AssignmentService } from '../../services/assignment.service';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-upload-assignment',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './upload-assignment.component.html',
})
export class UploadAssignmentComponent implements OnInit {
  private readonly assignmentService = inject(AssignmentService);
  private readonly employeeService = inject(EmployeeService);
  private readonly destroyRef = inject(DestroyRef);

  readonly employees = signal<Employee[]>([]);
  readonly loading = signal<boolean>(false);
  readonly submitting = signal<boolean>(false);
  readonly errorMessage = signal<string>('');
  readonly successMessage = signal<string>('');

  uploaderId: number | undefined;
  title = '';
  description = '';
  selectedFile: File | null = null;

  ngOnInit(): void {
    this.loadEmployees();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] ?? null;
  }

  upload(): void {
    if (!this.isFormValid()) {
      this.errorMessage.set('Please fill in all fields and select a file.');
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.assignmentService
      .upload(this.uploaderId!, this.title, this.description, this.selectedFile!)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.submitting.set(false))
      )
      .subscribe({
        next: () => {
          this.successMessage.set('Assignment uploaded successfully!');
          this.resetForm();
        },
        error: (err: Error) => this.errorMessage.set(err.message),
      });
  }

  private loadEmployees(): void {
    this.loading.set(true);

    this.employeeService
      .getAll()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: (data: Employee[]) => this.employees.set(data),
        error: (err: Error) => this.errorMessage.set(err.message),
      });
  }

  private isFormValid(): boolean {
    return (
      this.uploaderId != null &&
      this.title.trim().length > 0 &&
      this.description.trim().length > 0 &&
      this.selectedFile != null
    );
  }

  private resetForm(): void {
    this.title = '';
    this.description = '';
    this.selectedFile = null;
    this.uploaderId = undefined;
  }
}
