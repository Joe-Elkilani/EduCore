import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DisableTeacherDialog } from './disable-teacher-dialog';

describe('DisableTeacherDialog', () => {
  let component: DisableTeacherDialog;
  let fixture: ComponentFixture<DisableTeacherDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideTranslateService(), provideRouter([])],
      imports: [DisableTeacherDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(DisableTeacherDialog);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('impact', null);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
