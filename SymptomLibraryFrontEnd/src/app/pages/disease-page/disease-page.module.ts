import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { DiseasePageRoutingModule } from './disease-page-routing.module';
import { DiseaseModule } from './disease/disease.module';

@NgModule({
  declarations: [],
  imports: [CommonModule, DiseasePageRoutingModule, DiseaseModule],
})
export class DiseasePageModule {}
