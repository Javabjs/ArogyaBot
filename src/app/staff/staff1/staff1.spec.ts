import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Staff1 } from './staff1';

describe('Staff1', () => {
  let component: Staff1;
  let fixture: ComponentFixture<Staff1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Staff1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Staff1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
