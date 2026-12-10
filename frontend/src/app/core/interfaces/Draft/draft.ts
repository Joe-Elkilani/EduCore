type Action = 'assign' | 'keepWithoutTeacher' | 'pause';
export interface Draft {
  action: Action | null;
  substituteId: string | null;
}
