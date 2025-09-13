import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Staff3 } from './staff3';

describe('Staff3', () => {
  let component: Staff3;
  let fixture: ComponentFixture<Staff3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Staff3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Staff3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
