import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatListModule } from '@angular/material/list';
import { SymptomLibrarySelectionListComponent } from './symptom-library-selection-list.component';

@NgModule({
  declarations: [SymptomLibrarySelectionListComponent],
  imports: [CommonModule, MatListModule, FormsModule, ReactiveFormsModule],
  exports: [SymptomLibrarySelectionListComponent],
})
export class SymptomLibrarySelectionListModule {}
