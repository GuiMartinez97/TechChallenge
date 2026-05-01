import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SymptomLibraryTableComponent } from './symptom-library-table.component';

@NgModule({
  declarations: [SymptomLibraryTableComponent],
  imports: [CommonModule],
  exports: [SymptomLibraryTableComponent],
})
export class SymptomLibraryTableModule {}
