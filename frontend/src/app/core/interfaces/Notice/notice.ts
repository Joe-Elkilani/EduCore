export interface Notice {
  type: 'success' | 'error';
  key: string;
  params?: Record<string, string>;
}
