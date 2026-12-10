import { Service } from '@angular/core';
import {
  MockGroup,
  MockMembership,
  MockUser,
  SEED_GROUPS,
  SEED_MEMBERSHIPS,
  SEED_UNAVAILABILITY,
  SEED_USERS,
} from '../../interfaces/teachers/teachers.mock';
import { Observable, defer, of, delay, throwError } from 'rxjs';
import { TimeSlot, anyOverlap } from '../../interfaces/schedule-conflict/schedule-conflict';
import {
  TeacherRow,
  NewTeacherInput,
  AddTeacherResult,
  TeacherError,
  DisableImpact,
  AffectedGroup,
  SubstituteOption,
  GroupDecision,
  ConflictInfo,
} from '../../interfaces/teachers/taechers.model';

@Service()
export class Teachersservice {
  private users: MockUser[] = SEED_USERS.map((u) => ({ ...u }));
  private memberships: MockMembership[] = SEED_MEMBERSHIPS.map((m) => ({ ...m }));
  private groups: MockGroup[] = SEED_GROUPS.map((g) => ({
    ...g,
    slots: g.slots.map((s) => ({ ...s })),
  }));
  private unavailability = structuredClone(SEED_UNAVAILABILITY);
  private seq = 100;

  list(centerId: string): Observable<TeacherRow[]> {
    return defer(() =>
      of(this.memberships.filter((m) => m.centerId === centerId).map((m) => this.toRow(m))),
    ).pipe(delay(250));
  }

  add(centerId: string, input: NewTeacherInput): Observable<AddTeacherResult> {
    return defer(() => {
      const phone = input.phone.replace(/\s+/g, '');
      const existing = this.users.find((u) => u.phone === phone);

      if (existing) {
        if (this.memberships.some((m) => m.centerId === centerId && m.userId === existing.id)) {
          return throwError(() => new TeacherError('alreadyMember'));
        }
        const membership = this.newMembership(centerId, existing.id);
        return of<AddTeacherResult>({ kind: 'linked', teacher: this.toRow(membership) });
      }

      const user: MockUser = {
        id: `u-${++this.seq}`,
        fullName: input.fullName.trim(),
        phone,
        email: input.email?.trim() || undefined,
      };
      this.users.push(user);
      const membership = this.newMembership(centerId, user.id);
      return of<AddTeacherResult>({ kind: 'created', teacher: this.toRow(membership) });
    }).pipe(delay(300));
  }

  getDisableImpact(centerId: string, membershipId: string): Observable<DisableImpact> {
    return defer(() => {
      const membership = this.find(centerId, membershipId);
      if (!membership) return throwError(() => new TeacherError('notFound'));

      const candidates = this.memberships.filter(
        (m) => m.centerId === centerId && m.status === 'active' && m.id !== membershipId,
      );

      const groups: AffectedGroup[] = this.affectedGroups(centerId, membershipId).map((g) => ({
        id: g.id,
        name: g.name,
        subject: g.subject,
        slots: g.slots,
        substitutes: candidates
          .map<SubstituteOption>((c) => ({
            membershipId: c.id,
            fullName: this.userOf(c.userId).fullName,
            conflict: this.conflictFor(c.userId, centerId, g.slots, this.groups),
          }))
          .sort((a, b) => Number(a.conflict !== null) - Number(b.conflict !== null)),
      }));

      return of<DisableImpact>({ teacher: this.toRow(membership), groups });
    }).pipe(delay(250));
  }

  disable(centerId: string, membershipId: string, decisions: GroupDecision[]): Observable<void> {
    return defer(() => {
      const membership = this.find(centerId, membershipId);
      if (!membership) return throwError(() => new TeacherError('notFound'));

      const affected = this.affectedGroups(centerId, membershipId);
      const byGroup = new Map(decisions.map((d) => [d.groupId, d]));
      if (affected.some((g) => !byGroup.has(g.id))) {
        return throwError(() => new TeacherError('incompleteDecisions'));
      }

      const draft = this.groups.map((g) => ({ ...g }));
      for (const g of affected) {
        const decision = byGroup.get(g.id)!;
        const target = draft.find((x) => x.id === g.id)!;

        if (decision.action === 'assign') {
          const sub = this.find(centerId, decision.substituteId);
          if (!sub || sub.status !== 'active' || sub.id === membershipId) {
            return throwError(() => new TeacherError('conflict'));
          }
          if (this.conflictFor(sub.userId, centerId, g.slots, draft, g.id)) {
            return throwError(() => new TeacherError('conflict'));
          }
          target.teacherMembershipId = sub.id;
        } else if (decision.action === 'pause') {
          target.status = 'paused';
          target.teacherMembershipId = null;
        } else {
          target.teacherMembershipId = null;
        }
      }

      this.groups = draft;
      membership.status = 'disabled';
      return of(void 0);
    }).pipe(delay(300));
  }

  enable(centerId: string, membershipId: string): Observable<void> {
    return defer(() => {
      const membership = this.find(centerId, membershipId);
      if (!membership) return throwError(() => new TeacherError('notFound'));
      membership.status = 'active';
      return of(void 0);
    }).pipe(delay(200));
  }

  private find(centerId: string, membershipId: string): MockMembership | undefined {
    return this.memberships.find((m) => m.id === membershipId && m.centerId === centerId);
  }

  private userOf(userId: string): MockUser {
    return this.users.find((u) => u.id === userId)!;
  }

  private newMembership(centerId: string, userId: string): MockMembership {
    const m: MockMembership = { id: `m-${++this.seq}`, centerId, userId, status: 'active' };
    this.memberships.push(m);
    return m;
  }

  private affectedGroups(centerId: string, membershipId: string): MockGroup[] {
    return this.groups.filter(
      (g) =>
        g.centerId === centerId && g.teacherMembershipId === membershipId && g.status === 'active',
    );
  }

  private toRow(m: MockMembership): TeacherRow {
    const u = this.userOf(m.userId);
    return {
      membershipId: m.id,
      userId: u.id,
      fullName: u.fullName,
      phone: u.phone,
      email: u.email,
      status: m.status,
      activeGroups: this.groups.filter(
        (g) => g.teacherMembershipId === m.id && g.status === 'active',
      ).length,
    };
  }

  private conflictFor(
    userId: string,
    centerId: string,
    slots: TimeSlot[],
    groups: MockGroup[],
    ignoreGroupId?: string,
  ): ConflictInfo | null {
    const membershipIds = this.memberships
      .filter((m) => m.userId === userId && m.status === 'active')
      .map((m) => m.id);

    for (const g of groups) {
      if (g.id === ignoreGroupId || g.status !== 'active') continue;
      if (!g.teacherMembershipId || !membershipIds.includes(g.teacherMembershipId)) continue;
      if (anyOverlap(slots, g.slots)) {
        return g.centerId === centerId
          ? { reason: 'sameCenter', groupName: g.name }
          : { reason: 'otherCenter' };
      }
    }

    if (anyOverlap(slots, this.unavailability[userId] ?? [])) {
      return { reason: 'unavailable' };
    }
    return null;
  }
}
