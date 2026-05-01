import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SymptomLibraryInputModule } from 'src/app/shared/components/symptom-library-input/symptom-library-input.module';
import { SymptomLibraryLoadingModule } from 'src/app/shared/components/symptom-library-loading/symptom-library-loading.module';
import { SymptomLibrarySelectionListModule } from 'src/app/shared/components/symptom-library-selection-list/symptom-library-selection-list.module';
import { DiseaseComponent } from './disease.component';

@NgModule({
  declarations: [DiseaseComponent],
  imports: [
    CommonModule,
    SymptomLibraryInputModule,
    SymptomLibrarySelectionListModule,
    SymptomLibraryLoadingModule,
  ],
  exports: [DiseaseComponent],
})
export class DiseaseModule {}
