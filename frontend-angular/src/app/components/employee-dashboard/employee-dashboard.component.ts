import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs/operators';

import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee-dashboard.component.html',
})
export class EmployeeDashboardComponent implements OnInit {
  private readonly employeeService = inject(EmployeeService);
  private readonly destroyRef = inject(DestroyRef);

  readonly employees = signal<Employee[]>([]);
  readonly loading = signal<boolean>(false);
  readonly submitting = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  model: Employee = { name: '', email: '', role: 'student' };

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading.set(true);
    this.errorMessage.set('');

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

  addEmployee(): void {
    if (!this.isModelValid()) {
      this.errorMessage.set('Please fill in all fields with valid data.');
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');

    this.employeeService
      .create(this.model)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.submitting.set(false))
      )
      .subscribe({
        next: () => {
          this.resetForm();
          this.loadEmployees();
        },
        error: (err: Error) => this.errorMessage.set(err.message),
      });
  }

  deleteEmployee(id: number): void {
    this.errorMessage.set('');

    this.employeeService
      .delete(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.loadEmployees(),
        error: (err: Error) => this.errorMessage.set(err.message),
      });
  }

  private isModelValid(): boolean {
    return (
      this.model.name.trim().length > 0 &&
      this.model.email.trim().length > 0 &&
      this.model.role.trim().length > 0
    );
  }

  private resetForm(): void {
    this.model = { name: '', email: '', role: 'student' };
  }
}
