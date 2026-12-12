import { TimeSlot } from '../../scheduling/schedule-conflict';
import { MembershipStatus } from '../../interfaces/teachers/teachers.model';

export interface MockUser {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
}

export interface MockMembership {
  id: string;
  centerId: string;
  userId: string;
  status: MembershipStatus;
}

export interface MockGroup {
  id: string;
  centerId: string;
  name: string;
  subject: string;
  slots: TimeSlot[];
  status: 'active' | 'paused' | 'ended';
  teacherMembershipId: string | null;
}

const SUN = 0;
const TUE = 2;
const SAT = 6;

export const SEED_USERS: MockUser[] = [
  { id: 'u-t1', fullName: 'أحمد سمير', phone: '01011111111', email: 'ahmed.samir@example.com' },
  { id: 'u-teacher', fullName: 'سارة خالد', phone: '01022222222' },
  { id: 'u-t3', fullName: 'محمد علي', phone: '01033333333' },
  { id: 'u-t4', fullName: 'فاطمة حسن', phone: '01244444444' },
  { id: 'u-t5', fullName: 'هالة مصطفى', phone: '01555555555' },
  { id: 'u-t6', fullName: 'خالد إبراهيم', phone: '01066666666' },
];

export const SEED_MEMBERSHIPS: MockMembership[] = [
  { id: 'm-1', centerId: 'c-1', userId: 'u-t1', status: 'active' },
  { id: 'm-2', centerId: 'c-1', userId: 'u-teacher', status: 'active' },
  { id: 'm-3', centerId: 'c-1', userId: 'u-t3', status: 'active' },
  { id: 'm-4', centerId: 'c-1', userId: 'u-t4', status: 'active' },
  { id: 'm-5', centerId: 'c-1', userId: 'u-t5', status: 'disabled' },
  { id: 'm-6', centerId: 'c-2', userId: 'u-teacher', status: 'active' },
  { id: 'm-7', centerId: 'c-2', userId: 'u-t6', status: 'active' },
];

export const SEED_GROUPS: MockGroup[] = [
  {
    id: 'g-1',
    centerId: 'c-1',
    name: 'الرياضيات - أ',
    subject: 'الرياضيات',
    status: 'active',
    teacherMembershipId: 'm-1',
    slots: [
      { day: SAT, start: '09:00', end: '10:30' },
      { day: TUE, start: '09:00', end: '10:30' },
    ],
  },
  {
    id: 'g-2',
    centerId: 'c-1',
    name: 'الرياضيات - ب',
    subject: 'الرياضيات',
    status: 'active',
    teacherMembershipId: 'm-1',
    slots: [{ day: SUN, start: '12:00', end: '13:30' }],
  },
  {
    id: 'g-3',
    centerId: 'c-1',
    name: 'الفيزياء - ب',
    subject: 'الفيزياء',
    status: 'active',
    teacherMembershipId: 'm-2',
    slots: [{ day: SAT, start: '11:00', end: '12:30' }],
  },
  {
    id: 'g-4',
    centerId: 'c-1',
    name: 'الكيمياء - أ',
    subject: 'الكيمياء',
    status: 'active',
    teacherMembershipId: 'm-3',
    slots: [{ day: SAT, start: '13:00', end: '14:30' }],
  },
  {
    id: 'g-5',
    centerId: 'c-1',
    name: 'اللغة الإنجليزية - ج',
    subject: 'اللغة الإنجليزية',
    status: 'active',
    teacherMembershipId: 'm-4',
    slots: [{ day: TUE, start: '15:00', end: '16:30' }],
  },

  {
    id: 'g-8',
    centerId: 'c-1',
    name: 'اللغة الإنجليزية - د',
    subject: 'اللغة الإنجليزية',
    status: 'active',
    teacherMembershipId: 'm-4',
    slots: [{ day: SAT, start: '09:30', end: '11:00' }],
  },
  {
    id: 'g-6',
    centerId: 'c-2',
    name: 'الفيزياء - أ',
    subject: 'الفيزياء',
    status: 'active',
    teacherMembershipId: 'm-6',
    slots: [{ day: SAT, start: '14:00', end: '15:30' }],
  },
  {
    id: 'g-7',
    centerId: 'c-2',
    name: 'الأحياء - أ',
    subject: 'الأحياء',
    status: 'active',
    teacherMembershipId: 'm-7',
    slots: [{ day: SUN, start: '10:00', end: '11:30' }],
  },
];

export const SEED_UNAVAILABILITY: Record<string, TimeSlot[]> = {
  'u-teacher': [{ day: SUN, start: '10:00', end: '14:00' }],
};
