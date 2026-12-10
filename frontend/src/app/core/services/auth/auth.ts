import { computed, Service, signal } from '@angular/core';
import { CenterSummary, CurrentUser, UserRole } from '../../interfaces/user/user';
const MOCK_USERS: Record<UserRole, CurrentUser> = {
  center_owner: {
    id: 'u-owner',
    fullName: 'أحمد حسن',
    role: 'center_owner',
    centers: [{ id: 'c-1', name: 'سنتر النور التعليمي' }],
  },
  teacher: {
    id: 'u-teacher',
    fullName: 'سارة خالد',
    role: 'teacher',
    centers: [
      { id: 'c-1', name: 'سنتر النور التعليمي' },
      { id: 'c-2', name: 'سنتر المستقبل' },
    ],
  },
  student: {
    id: 'u-student',
    fullName: 'عمر خالد',
    role: 'student',
    centers: [{ id: 'c-1', name: 'سنتر النور التعليمي' }],
  },
  parent: {
    id: 'u-parent',
    fullName: 'محمود علي',
    role: 'parent',
    centers: [{ id: 'c-1', name: 'سنتر النور التعليمي' }],
  },
};
@Service()
export class Auth {
  private readonly _user = signal<CurrentUser>(MOCK_USERS.center_owner);
  private readonly _activeCenterId = signal<string>(MOCK_USERS.center_owner.centers[0].id);

  readonly user = this._user.asReadonly();
  readonly role = computed(() => this._user().role);

  readonly activeCenter = computed<CenterSummary>(() => {
    const u = this._user();
    return u.centers.find((c) => c.id === this._activeCenterId()) ?? u.centers[0];
  });

  setActiveCenter(centerId: string): void {
    if (this._user().centers.some((c) => c.id === centerId)) {
      this._activeCenterId.set(centerId);
    }
  }

  devSwitchRole(role: UserRole): void {
    const user = MOCK_USERS[role];
    this._user.set(user);
    this._activeCenterId.set(user.centers[0].id);
  }

  hasRole(roles: readonly UserRole[]): boolean {
    return roles.includes(this._user().role);
  }
}
