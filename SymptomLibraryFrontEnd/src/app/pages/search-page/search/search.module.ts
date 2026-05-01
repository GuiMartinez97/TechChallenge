import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SymptomLibrarySelectionListModule } from 'src/app/shared/components/symptom-library-selection-list/symptom-library-selection-list.module';
import { SymptomLibraryTableModule } from 'src/app/shared/components/symptom-library-table/symptom-library-table.module';
import { SearchComponent } from './search.component';

@NgModule({
  declarations: [SearchComponent],
  imports: [CommonModule, SymptomLibraryTableModule, SymptomLibrarySelectionListModule],
  exports: [SearchComponent],
})
export class SearchModule {}
