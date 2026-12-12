import { UserRole } from '../interfaces/user/user';

export interface Navitems {
  key: string;
  icon: string;
  route?: string;
  roles: readonly UserRole[];
  footer?: boolean;
}

const ALL: readonly UserRole[] = ['center_owner', 'teacher', 'student', 'parent'];

export const NAV_ITEMS: readonly Navitems[] = [
  { key: 'dashboard', icon: 'fa-solid fa-house', route: '/dashboard', roles: ['center_owner'] },
  { key: 'teachers', icon: 'fa-solid fa-user-tie', route: '/teachers', roles: ['center_owner'] },
  { key: 'students', icon: 'fa-solid fa-users', roles: ['center_owner', 'teacher'] },
  { key: 'subjects', icon: 'fa-solid fa-book', roles: ['center_owner'] },
  { key: 'groups', icon: 'fa-solid fa-people-group', roles: ['center_owner', 'teacher'] },
  { key: 'schedule', icon: 'fa-regular fa-calendar', roles: ALL },
  { key: 'attendance', icon: 'fa-solid fa-circle-check', roles: ALL },
  { key: 'payments', icon: 'fa-solid fa-credit-card', roles: ['center_owner', 'parent'] },
  { key: 'reports', icon: 'fa-solid fa-chart-column', roles: ['center_owner'] },
  { key: 'settings', icon: 'fa-solid fa-gear', roles: ['center_owner'], footer: true },
];
