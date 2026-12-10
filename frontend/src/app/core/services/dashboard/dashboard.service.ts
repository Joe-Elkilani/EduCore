import { Service } from '@angular/core';
import { DashboardData, ScheduleItem } from '../../interfaces/dashboard/dashboard';
import { delay, Observable, of } from 'rxjs';

@Service()
export class DashboardService {
  getDashboard(_centerId: string): Observable<DashboardData> {
    return of(this.mock()).pipe(delay(300)); // delay بسيط يحاكي الشبكة
  }

  private mock(): DashboardData {
    return {
      stats: {
        totalStudents: 1240,
        totalTeachers: 85,
        activeGroups: 48,
        todaySessions: 12,
        deltas: { students: 12, teachers: 8, groups: 5, sessions: 0 },
      },
      schedule: [
        this.session('s1', 'الرياضيات', 'مجموعة أ', 'د. أحمد سمير', '09:00', '10:30', 'inProgress'),
        this.session('s2', 'الفيزياء', 'مجموعة ب', 'د. سارة خالد', '11:00', '12:30', 'upcoming'),
        this.session('s3', 'الكيمياء', 'مجموعة أ', 'د. محمد علي', '13:00', '14:30', 'upcoming'),
        this.session(
          's4',
          'اللغة الإنجليزية',
          'مجموعة ج',
          'د. فاطمة حسن',
          '15:00',
          '16:30',
          'upcoming',
        ),
      ],
      attendance: { presentPct: 92, absentPct: 5, latePct: 3 },
      activities: [
        { id: 'a1', type: 'studentRegistered', subjectName: 'عمر خالد', minutesAgo: 2 },
        { id: 'a2', type: 'groupUpdated', subjectName: 'الرياضيات - أ', minutesAgo: 5 },
        { id: 'a3', type: 'paymentReceived', amountEgp: 1200, minutesAgo: 8 },
        { id: 'a4', type: 'attendanceMarked', subjectName: 'المجموعة ب', minutesAgo: 10 },
      ],
    };
  }

  private session(
    id: string,
    subject: string,
    groupName: string,
    teacherName: string,
    from: string,
    to: string,
    status: ScheduleItem['status'],
  ): ScheduleItem {
    const today = new Date();
    const at = (hhmm: string) => {
      const [h, m] = hhmm.split(':').map(Number);
      const d = new Date(today);
      d.setHours(h, m, 0, 0);
      return d.toISOString();
    };
    return { id, subject, groupName, teacherName, startsAt: at(from), endsAt: at(to), status };
  }
}
