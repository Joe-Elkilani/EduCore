import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { AddTeacherResult, TeacherError } from '../../../core/interfaces/teachers/teachers.model';
import { TeachersService } from '../../../core/services/teachers/teachers.service';
import { Auth } from '../../../core/services/auth/auth';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { Modal } from '../../../shared/ui/modal/modal';

const EG_MOBILE = /^01[0125]\d{8}$/;
@Component({
  imports: [ReactiveFormsModule, TranslatePipe, Modal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-teacher-form-dialog',
  styleUrl: './teacher-form-dialog.css',
  templateUrl: './teacher-form-dialog.html',
})
export class TeacherFormDialog {
  readonly open = input.required<boolean>();
  readonly closed = output<void>();
  readonly saved = output<AddTeacherResult>();

  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly service = inject(TeachersService);
  private readonly auth = inject(Auth);

  protected readonly saving = signal(false);
  protected readonly errorKey = signal<string | null>(null);

  protected readonly form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.required, Validators.pattern(EG_MOBILE)]],
    email: ['', [Validators.email]],
  });

  constructor() {
    effect(() => {
      if (this.open()) {
        untracked(() => {
          this.form.reset();
          this.errorKey.set(null);
          this.saving.set(false);
        });
      }
    });
  }

  protected invalid(name: 'fullName' | 'phone' | 'email'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    this.errorKey.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { fullName, phone, email } = this.form.getRawValue();
    this.saving.set(true);
    this.service
      .add(this.auth.activeCenter().id, { fullName, phone, email: email || undefined })
      .subscribe({
        next: (result) => {
          this.saving.set(false);
          this.saved.emit(result);
        },
        error: (e: unknown) => {
          this.saving.set(false);
          this.errorKey.set(
            e instanceof TeacherError ? `teachers.errors.${e.code}` : 'common.genericError',
          );
        },
      });
  }
}
