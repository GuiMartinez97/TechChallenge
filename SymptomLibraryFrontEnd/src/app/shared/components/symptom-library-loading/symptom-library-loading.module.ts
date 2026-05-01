import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SymptomLibraryLoadingComponent } from './symptom-library-loading.component';

@NgModule({
  declarations: [SymptomLibraryLoadingComponent],
  imports: [CommonModule],
  exports: [SymptomLibraryLoadingComponent],
})
export class SymptomLibraryLoadingModule {}
