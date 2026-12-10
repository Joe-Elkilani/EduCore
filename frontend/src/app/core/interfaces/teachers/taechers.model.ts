import { TimeSlot } from '../schedule-conflict/schedule-conflict';

export type MembershipStatus = 'active' | 'disabled';

export interface TeacherRow {
  membershipId: string;
  userId: string;
  fullName: string;
  phone: string;
  email?: string;
  status: MembershipStatus;
  activeGroups: number;
}

export interface NewTeacherInput {
  fullName: string;
  phone: string;
  email?: string;
}

export interface AddTeacherResult {
  kind: 'created' | 'linked';
  teacher: TeacherRow;
}

export type ConflictReason = 'sameCenter' | 'otherCenter' | 'unavailable';

export interface ConflictInfo {
  reason: ConflictReason;
  groupName?: string;
}

export interface SubstituteOption {
  membershipId: string;
  fullName: string;
  conflict: ConflictInfo | null;
}

export interface AffectedGroup {
  id: string;
  name: string;
  subject: string;
  slots: TimeSlot[];
  substitutes: SubstituteOption[];
}

export interface DisableImpact {
  teacher: TeacherRow;
  groups: AffectedGroup[];
}

export type GroupDecision = { groupId: string } & (
  | { action: 'assign'; substituteId: string }
  | { action: 'keepWithoutTeacher' }
  | { action: 'pause' }
);

export type TeacherErrorCode = 'alreadyMember' | 'conflict' | 'incompleteDecisions' | 'notFound';

export class TeacherError extends Error {
  constructor(readonly code: TeacherErrorCode) {
    super(code);
  }
}
