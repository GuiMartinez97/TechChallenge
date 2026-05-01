import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderContainer } from 'src/app/shared/containers/header-container';
import { SymptomService } from 'src/app/shared/services/symptom.service';

@Component({
  selector: 'symptoms',
  templateUrl: './symptoms.component.html',
  styleUrls: ['./symptoms.component.scss'],
})
export class SymptomsComponent {
  constructor(
    private headerContainer: HeaderContainer,
    private symptomService: SymptomService,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.headerContainer.changeTitle('New Symptom');
  }
  showLoading: boolean = false;
  wasSubmitted: boolean = false;
  showError: boolean = false;
  errorLabel: string = '';
  newSymptomFormGroup: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
  });

  save(): void {
    if (this.newSymptomFormGroup.invalid) {
      this.wasSubmitted = true;
    } else {
      this.showLoading = true;
      this.symptomService
        .create({
          name: this.newSymptomFormGroup.get('name')?.value,
        })
        .subscribe({
          next: (resp) => {
            this.router.navigate(['search']);
          },
          error: (err) => {
            this.errorLabel = 'Error during save procedure.';
            this.showError = true;
          },
        });
    }
  }
}
