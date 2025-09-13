import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Staff2 } from './staff2';

describe('Staff2', () => {
  let component: Staff2;
  let fixture: ComponentFixture<Staff2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Staff2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Staff2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
