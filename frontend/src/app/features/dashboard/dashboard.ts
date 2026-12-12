import { DashboardService } from './../../core/services/dashboard/dashboard.service';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { Auth } from '../../core/services/auth/auth';
import { Language } from '../../core/services/i18n/language';
import { TranslatePipe } from '@ngx-translate/core';
import { ActivityType, SessionStatus } from '../../core/interfaces/dashboard/dashboard';
import { StatCard } from '../../shared/ui/stat-card/stat-card';
const STATUS_CLASS: Record<SessionStatus, string> = {
  inProgress: 'bg-blue-100 text-blue-700',
  upcoming: 'bg-slate-100 text-slate-600',
  done: 'bg-emerald-100 text-emerald-700',
};

const ACTIVITY_STYLE: Record<ActivityType, { icon: string; cls: string }> = {
  studentRegistered: { icon: 'fa-solid fa-user-plus', cls: 'text-emerald-600' },
  groupUpdated: { icon: 'fa-solid fa-users', cls: 'text-blue-600' },
  paymentReceived: { icon: 'fa-solid fa-credit-card', cls: 'text-purple-600' },
  attendanceMarked: { icon: 'fa-solid fa-circle-check', cls: 'text-emerald-600' },
};
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, StatCard],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly auth = inject(Auth);
  private readonly service = inject(DashboardService);
  private readonly language = inject(Language);

  protected readonly user = this.auth.user;

  private readonly data = toSignal(
    toObservable(this.auth.activeCenter).pipe(switchMap((c) => this.service.getDashboard(c.id))),
  );

  protected readonly todayLabel = computed(() =>
    new Intl.DateTimeFormat(this.language.locale(), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date()),
  );

  protected readonly vm = computed(() => {
    const d = this.data();
    if (!d) return null;

    const locale = this.language.locale();
    const num = new Intl.NumberFormat(locale);
    const time = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' });
    const money = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0,
    });
    const rel = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

    const att = d.attendance;
    const presentEnd = att.presentPct;
    const absentEnd = presentEnd + att.absentPct;

    return {
      stats: [
        {
          key: 'students',
          icon: 'fa-solid fa-users',
          tone: 'blue',
          value: num.format(d.stats.totalStudents),
          delta: d.stats.deltas.students,
        },
        {
          key: 'teachers',
          icon: 'fa-solid fa-user-tie',
          tone: 'green',
          value: num.format(d.stats.totalTeachers),
          delta: d.stats.deltas.teachers,
        },
        {
          key: 'groups',
          icon: 'fa-solid fa-layer-group',
          tone: 'purple',
          value: num.format(d.stats.activeGroups),
          delta: d.stats.deltas.groups,
        },
        {
          key: 'sessions',
          icon: 'fa-regular fa-calendar-check',
          tone: 'orange',
          value: num.format(d.stats.todaySessions),
          delta: d.stats.deltas.sessions,
        },
      ] as const,
      schedule: d.schedule.map((s) => ({
        id: s.id,
        title: `${s.subject} - ${s.groupName}`,
        teacher: s.teacherName,
        range: `${time.format(new Date(s.startsAt))} – ${time.format(new Date(s.endsAt))}`,
        status: s.status,
        statusClass: STATUS_CLASS[s.status],
        active: s.status === 'inProgress',
      })),
      attendance: {
        overall: `${num.format(att.presentPct)}%`,
        present: `${num.format(att.presentPct)}%`,
        absent: `${num.format(att.absentPct)}%`,
        late: `${num.format(att.latePct)}%`,
        gradient: `conic-gradient(#2563eb 0 ${presentEnd}%, #ef4444 ${presentEnd}% ${absentEnd}%, #f59e0b ${absentEnd}% 100%)`,
      },
      activities: d.activities.map((a) => ({
        id: a.id,
        key: `dashboard.activity.${a.type}`,
        params: {
          name: a.subjectName ?? '',
          amount: a.amountEgp != null ? money.format(a.amountEgp) : '',
        },
        when: rel.format(-a.minutesAgo, 'minute'),
        ...ACTIVITY_STYLE[a.type],
      })),
    };
  });
}
