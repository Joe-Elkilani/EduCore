export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  activeGroups: number;
  todaySessions: number;
  deltas: {
    students: number;
    teachers: number;
    groups: number;
    sessions: number;
  };
}

export type SessionStatus = 'inProgress' | 'upcoming' | 'done';

export interface ScheduleItem {
  id: string;
  subject: string;
  groupName: string;
  teacherName: string;
  startsAt: string;
  endsAt: string;
  status: SessionStatus;
}

export interface AttendanceSummary {
  presentPct: number;
  absentPct: number;
  latePct: number;
}

export type ActivityType =
  'studentRegistered' | 'groupUpdated' | 'paymentReceived' | 'attendanceMarked';

export interface ActivityItem {
  id: string;
  type: ActivityType;
  subjectName?: string;
  amountEgp?: number;
  minutesAgo: number;
}

export interface DashboardData {
  stats: DashboardStats;
  schedule: ScheduleItem[];
  attendance: AttendanceSummary;
  activities: ActivityItem[];
}
