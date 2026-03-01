import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs/operators';

import { AssignmentService } from '../../services/assignment.service';
import { CommentService } from '../../services/comment.service';
import { Assignment } from '../../models/assignment.model';
import { Comment } from '../../models/comment.model';

@Component({
  selector: 'app-class-comments',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './class-comments.component.html',
})
export class ClassCommentsComponent implements OnInit {
  private readonly assignmentService = inject(AssignmentService);
  private readonly commentService = inject(CommentService);
  private readonly destroyRef = inject(DestroyRef);

  readonly assignments = signal<Assignment[]>([]);
  readonly comments = signal<Comment[]>([]);
  readonly loadingAssignments = signal<boolean>(false);
  readonly loadingComments = signal<boolean>(false);
  readonly submitting = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  selectedAssignmentId: number | undefined;
  authorName = '';
  commentContent = '';

  ngOnInit(): void {
    this.loadAssignments();
  }

  onAssignmentSelected(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const value = select.value;

    if (!value) {
      this.selectedAssignmentId = undefined;
      this.comments.set([]);
      return;
    }

    const id = Number(value);
    if (isNaN(id)) {
      return;
    }

    this.selectedAssignmentId = id;
    this.loadComments(id);
  }

  addComment(): void {
    if (!this.selectedAssignmentId) {
      return;
    }

    if (!this.authorName.trim() || !this.commentContent.trim()) {
      this.errorMessage.set('Please fill in your name and comment.');
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');

    const comment: Comment = {
      authorName: this.authorName.trim(),
      content: this.commentContent.trim(),
    };

    this.commentService
      .add(this.selectedAssignmentId, comment)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.submitting.set(false))
      )
      .subscribe({
        next: () => {
          this.authorName = '';
          this.commentContent = '';
          this.loadComments(this.selectedAssignmentId!);
        },
        error: (err: Error) => this.errorMessage.set(err.message),
      });
  }

  private loadAssignments(): void {
    this.loadingAssignments.set(true);
    this.errorMessage.set('');

    this.assignmentService
      .getAll()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loadingAssignments.set(false))
      )
      .subscribe({
        next: (data: Assignment[]) => this.assignments.set(data),
        error: (err: Error) => this.errorMessage.set(err.message),
      });
  }

  private loadComments(assignmentId: number): void {
    this.loadingComments.set(true);
    this.errorMessage.set('');

    this.commentService
      .getByAssignment(assignmentId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loadingComments.set(false))
      )
      .subscribe({
        next: (data: Comment[]) => this.comments.set(data),
        error: (err: Error) => this.errorMessage.set(err.message),
      });
  }
}
