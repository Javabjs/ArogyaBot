import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Staff1Component } from './staff1/staff1';
import { Staff2Component } from './staff2/staff2';
import { Staff3Component } from './staff3/staff3';

const staffRoutes: Routes = [
  { path: 'staff1', component: Staff1Component },
  { path: 'staff2', component: Staff2Component },
  { path: 'staff3', component: Staff3Component },
];

@NgModule({
  imports: [RouterModule.forChild(staffRoutes)],
  exports: [RouterModule],
})
export class StaffModule {}
