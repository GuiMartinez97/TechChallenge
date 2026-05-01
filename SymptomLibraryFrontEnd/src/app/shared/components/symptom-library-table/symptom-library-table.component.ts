import { Component, Input } from '@angular/core';

@Component({
  selector: 'symptom-library-table',
  templateUrl: './symptom-library-table.component.html',
  styleUrls: ['./symptom-library-table.component.scss'],
})
export class SymptomLibraryTableComponent {
  @Input() headers = new Array<string>();
  @Input() contents = new Array<any>();
  @Input() contentProp = new Array<string>();
  @Input() isPresenceList = false;
}
