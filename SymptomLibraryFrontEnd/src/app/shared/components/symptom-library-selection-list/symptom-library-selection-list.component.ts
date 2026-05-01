import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'symptom-library-selection-list',
  templateUrl: './symptom-library-selection-list.component.html',
  styleUrls: ['./symptom-library-selection-list.component.scss'],
})
export class SymptomLibrarySelectionListComponent {
  @Input() selectionList = new Array<{ name: string; value: string }>();
  @Input() parentFormGroup: FormGroup = new FormGroup({});
  @Input() childFormControlName: string = '';
  @Input() label: string = '';
  @Output() selectionChange = new EventEmitter();

  componentSelectionChange(): void {
    this.selectionChange.emit();
  }
}
