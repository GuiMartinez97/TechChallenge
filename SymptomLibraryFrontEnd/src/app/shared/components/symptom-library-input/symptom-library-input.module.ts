import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SymptomLibraryInputComponent } from './symptom-library-input.component';

@NgModule({
  declarations: [SymptomLibraryInputComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  exports: [SymptomLibraryInputComponent],
})
export class SymptomLibraryInputModule {}
