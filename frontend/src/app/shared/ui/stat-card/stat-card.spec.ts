import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatCard } from './stat-card';

describe('StatCard', () => {
  let fixture: ComponentFixture<StatCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [StatCard] }).compileComponents();
    fixture = TestBed.createComponent(StatCard);
    fixture.componentRef.setInput('label', 'الطلاب');
    fixture.componentRef.setInput('value', '1,240');
    fixture.componentRef.setInput('icon', 'fa-solid fa-users');
    fixture.componentRef.setInput('delta', 12);
    await fixture.whenStable();
  });

  it('renders label, value and delta', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('الطلاب');
    expect(text).toContain('1,240');
    expect(text).toContain('12%');
  });
});
