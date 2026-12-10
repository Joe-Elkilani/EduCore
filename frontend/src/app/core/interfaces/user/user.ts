export type UserRole = 'center_owner' | 'teacher' | 'student' | 'parent';

export const USER_ROLES: readonly UserRole[] = ['center_owner', 'teacher', 'student', 'parent'];

export interface CenterSummary {
  id: string;
  name: string;
}

export interface CurrentUser {
  id: string;
  fullName: string;
  role: UserRole;
  centers: CenterSummary[];
}
