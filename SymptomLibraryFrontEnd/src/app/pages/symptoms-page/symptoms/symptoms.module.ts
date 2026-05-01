import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SymptomLibraryInputModule } from 'src/app/shared/components/symptom-library-input/symptom-library-input.module';
import { SymptomLibraryLoadingModule } from 'src/app/shared/components/symptom-library-loading/symptom-library-loading.module';
import { SymptomsComponent } from './symptoms.component';

@NgModule({
  declarations: [SymptomsComponent],
  imports: [CommonModule, SymptomLibraryInputModule, SymptomLibraryLoadingModule],
  exports: [SymptomsComponent],
})
export class SymptomsModule {}
