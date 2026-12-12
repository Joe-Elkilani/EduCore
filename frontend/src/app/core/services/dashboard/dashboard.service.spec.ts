import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  it('returns mock dashboard data', async () => {
    const service = TestBed.inject(DashboardService);
    const data = await firstValueFrom(service.getDashboard('c-1'));
    expect(data.stats.totalStudents).toBeGreaterThan(0);
    expect(data.schedule.length).toBeGreaterThan(0);
  });
});
