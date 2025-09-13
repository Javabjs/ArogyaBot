import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Staff1Component } from './staff1/staff1';
import { Staff2Component } from './staff2/staff2';
import { Staff3Component } from './staff3/staff3';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [CommonModule, Staff1Component, Staff2Component, Staff3Component],
  templateUrl: './staff.html',
  styleUrls: ['./staff.css']
})
export class StaffComponent {
  selectedStaff: number = 1;

  selectStaff(staffNum: number) {
    this.selectedStaff = staffNum;
  }
}
