import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'symptom-library-input',
  templateUrl: './symptom-library-input.component.html',
  styleUrls: ['./symptom-library-input.component.scss'],
})
export class SymptomLibraryInputComponent {
  @Input() label: string = '';
  @Input() type: string = 'text';
  @Input() placeHolder: string = '';
  @Input() parentFormGroup: FormGroup = new FormGroup({});
  @Input() childFormControlName: string = '';
  @Input() wasSubmitted: boolean = false;
  @Input() maxlength = 10000;
}
