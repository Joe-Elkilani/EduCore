import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TeacherFormDialog } from './teacher-form-dialog';

describe('TeacherFormDialog', () => {
  let component: TeacherFormDialog;
  let fixture: ComponentFixture<TeacherFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideTranslateService(), provideRouter([])],
      imports: [TeacherFormDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(TeacherFormDialog);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('open', false);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
