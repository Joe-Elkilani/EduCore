import { ChangeDetectionStrategy, Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { Auth } from '../../core/services/auth/auth';
import { TranslatePipe } from '@ngx-translate/core';
import { Notice } from '../../core/interfaces/Notice/notice';
import {
  AddTeacherResult,
  DisableImpact,
  GroupDecision,
  MembershipStatus,
  TeacherError,
  TeacherRow,
} from '../../core/interfaces/teachers/teachers.model';
import { TeachersService } from '../../core/services/teachers/teachers.service';
import { TeacherFormDialog } from './teacher-form-dialog/teacher-form-dialog';
import { DisableTeacherDialog } from './disable-teacher-dialog/disable-teacher-dialog';
type StatusFilter = 'all' | MembershipStatus;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, TeacherFormDialog, DisableTeacherDialog],
  selector: 'app-teachers',
  styleUrl: './teachers.css',
  templateUrl: './teachers.html',
})
export class Teachers {
  private readonly auth = inject(Auth);
  private readonly service = inject(TeachersService);
  protected readonly teachers = signal<TeacherRow[] | null>(null);
  protected readonly query = signal('');
  protected readonly filter = signal<StatusFilter>('all');
  protected readonly filters: readonly StatusFilter[] = ['all', 'active', 'disabled'];

  protected readonly addOpen = signal(false);
  protected readonly impact = signal<DisableImpact | null>(null);
  protected readonly disabling = signal(false);
  protected readonly disableErrorKey = signal<string | null>(null);
  protected readonly notice = signal<Notice | null>(null);

  protected readonly visible = computed(() => {
    const all = this.teachers() ?? [];
    const q = this.query().trim().toLowerCase();
    const f = this.filter();
    return all.filter(
      (t) =>
        (f === 'all' || t.status === f) &&
        (!q || t.fullName.toLowerCase().includes(q) || t.phone.includes(q)),
    );
  });

  protected readonly counts = computed(() => {
    const all = this.teachers() ?? [];
    return {
      all: all.length,
      active: all.filter((t) => t.status === 'active').length,
      disabled: all.filter((t) => t.status === 'disabled').length,
    };
  });

  private noticeTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      const centerId = this.auth.activeCenter().id;
      untracked(() => {
        this.teachers.set(null);
        this.load(centerId);
      });
    });
  }

  protected setQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected onAdded(result: AddTeacherResult): void {
    this.addOpen.set(false);
    this.load();
    this.show({
      type: 'success',
      key: result.kind === 'linked' ? 'teachers.notice.linked' : 'teachers.notice.created',
      params: { name: result.teacher.fullName },
    });
  }

  /** بنجيب الأول المجموعات المتأثرة وبعدين نفتح حوار القرارات */
  protected startDisable(row: TeacherRow): void {
    this.disableErrorKey.set(null);
    this.service.getDisableImpact(this.auth.activeCenter().id, row.membershipId).subscribe({
      next: (impact) => this.impact.set(impact),
      error: (e: unknown) => this.show({ type: 'error', key: this.errorKey(e) }),
    });
  }

  protected closeDisable(): void {
    this.impact.set(null);
    this.disableErrorKey.set(null);
  }

  protected confirmDisable(decisions: GroupDecision[]): void {
    const imp = this.impact();
    if (!imp) return;
    this.disabling.set(true);
    this.service
      .disable(this.auth.activeCenter().id, imp.teacher.membershipId, decisions)
      .subscribe({
        next: () => {
          this.disabling.set(false);
          this.closeDisable();
          this.load();
          this.show({
            type: 'success',
            key: 'teachers.notice.disabled',
            params: { name: imp.teacher.fullName },
          });
        },
        error: (e: unknown) => {
          this.disabling.set(false);
          this.disableErrorKey.set(this.errorKey(e));
        },
      });
  }

  protected enable(row: TeacherRow): void {
    this.service.enable(this.auth.activeCenter().id, row.membershipId).subscribe({
      next: () => {
        this.load();
        this.show({
          type: 'success',
          key: 'teachers.notice.enabled',
          params: { name: row.fullName },
        });
      },
      error: (e: unknown) => this.show({ type: 'error', key: this.errorKey(e) }),
    });
  }

  protected dismissNotice(): void {
    this.notice.set(null);
  }

  private load(centerId = this.auth.activeCenter().id): void {
    this.service.list(centerId).subscribe((rows) => this.teachers.set(rows));
  }

  private errorKey(e: unknown): string {
    return e instanceof TeacherError ? `teachers.errors.${e.code}` : 'common.genericError';
  }

  private show(notice: Notice): void {
    clearTimeout(this.noticeTimer);
    this.notice.set(notice);
    this.noticeTimer = setTimeout(() => this.notice.set(null), 5000);
  }
}
