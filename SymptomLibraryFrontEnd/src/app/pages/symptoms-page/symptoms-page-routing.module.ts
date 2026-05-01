import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SymptomsComponent } from './symptoms/symptoms.component';

const routes: Routes = [
  { path: '', redirectTo: 'new', pathMatch: 'full' },
  {
    path: 'new',
    component: SymptomsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SymptomsPageRoutingModule {}
