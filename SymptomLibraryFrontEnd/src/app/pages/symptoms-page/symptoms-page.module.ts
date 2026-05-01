import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SymptomsPageRoutingModule } from './symptoms-page-routing.module';
import { SymptomsModule } from './symptoms/symptoms.module';

@NgModule({
  declarations: [],
  imports: [CommonModule, SymptomsPageRoutingModule, SymptomsModule],
})
export class SymptomsPageModule {}
