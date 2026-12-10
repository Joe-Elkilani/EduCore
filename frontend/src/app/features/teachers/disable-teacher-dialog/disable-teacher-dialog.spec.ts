import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DisableTeacherDialog } from './disable-teacher-dialog';

describe('DisableTeacherDialog', () => {
  let component: DisableTeacherDialog;
  let fixture: ComponentFixture<DisableTeacherDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisableTeacherDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(DisableTeacherDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
