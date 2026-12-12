import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  ChangeDetectionStrategy,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DisableImpact, GroupDecision } from '../../../core/interfaces/teachers/teachers.model';
import { Language } from '../../../core/services/i18n/language';
import { TimeSlot } from '../../../core/scheduling/schedule-conflict';
import { Draft } from '../../../core/interfaces/Draft/draft';
import { Modal } from '../../../shared/ui/modal/modal';
type Action = 'assign' | 'keepWithoutTeacher' | 'pause';
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, Modal],
  selector: 'app-disable-teacher-dialog',
  styleUrl: './disable-teacher-dialog.css',
  templateUrl: './disable-teacher-dialog.html',
})
export class DisableTeacherDialog {
  readonly impact = input.required<DisableImpact | null>();
  readonly saving = input(false);
  readonly errorKey = input<string | null>(null);

  readonly closed = output<void>();
  readonly confirmed = output<GroupDecision[]>();

  private readonly language = inject(Language);
  private readonly drafts = signal<Record<string, Draft>>({});

  constructor() {
    // كل مرة بنفتح فيها الحوار لمدرس: نبدأ من غير أي قرار مختار
    effect(() => {
      this.impact();
      untracked(() => this.drafts.set({}));
    });
  }

  protected draft(groupId: string): Draft {
    return this.drafts()[groupId] ?? { action: null, substituteId: null };
  }

  protected readonly complete = computed(() => {
    const imp = this.impact();
    if (!imp) return false;
    return imp.groups.every((g) => {
      const d = this.draft(g.id);
      return (
        d.action === 'keepWithoutTeacher' ||
        d.action === 'pause' ||
        (d.action === 'assign' && !!d.substituteId)
      );
    });
  });

  protected setAction(groupId: string, action: Action): void {
    this.drafts.update((d) => ({ ...d, [groupId]: { action, substituteId: null } }));
  }

  protected setSubstitute(groupId: string, substituteId: string): void {
    this.drafts.update((d) => ({
      ...d,
      [groupId]: { action: 'assign', substituteId: substituteId || null },
    }));
  }

  protected confirm(): void {
    const imp = this.impact();
    if (!imp || !this.complete()) return;
    const decisions = imp.groups.map<GroupDecision>((g) => {
      const d = this.draft(g.id);
      if (d.action === 'assign')
        return { groupId: g.id, action: 'assign', substituteId: d.substituteId! };
      return { groupId: g.id, action: d.action as 'pause' | 'keepWithoutTeacher' };
    });
    this.confirmed.emit(decisions);
  }

  protected slotLabel(s: TimeSlot): string {
    const day = new Intl.DateTimeFormat(this.language.locale(), { weekday: 'long' }).format(
      new Date(2024, 0, 7 + s.day),
    );
    return `${day} ${s.start}–${s.end}`;
  }
}
