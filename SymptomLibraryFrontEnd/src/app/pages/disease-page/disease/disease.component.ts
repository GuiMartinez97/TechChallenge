import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderContainer } from 'src/app/shared/containers/header-container';
import { Disease } from 'src/app/shared/models/disease.model';
import { Symptom } from 'src/app/shared/models/symptom.model';
import { DiseaseService } from 'src/app/shared/services/disease.service';
import { SymptomService } from 'src/app/shared/services/symptom.service';

@Component({
  selector: 'disease',
  templateUrl: './disease.component.html',
  styleUrls: ['./disease.component.scss'],
})
export class DiseaseComponent implements OnInit {
  showError: boolean = false;
  errorLabel: string = '';
  showLoading: boolean = false;
  avaliableSymptons = new Array<{ name: string; value: string }>();
  newDiseaseFormGroup: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    symptoms: new FormControl([]),
  });
  wasSubmitted: boolean = false;
  showSelectionList: boolean = false;
  constructor(
    private headerContainer: HeaderContainer,
    private symptomService: SymptomService,
    private diseaseService: DiseaseService,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.headerContainer.changeTitle('New Disease');
    this.symptomService.fildAll().subscribe({
      next: (resp) => {
        resp.forEach((r) => {
          this.avaliableSymptons.push({ name: r.name, value: r.name });
        });
      },
      error: (err) => {
        this.errorLabel = 'Error during symptom fetch.';
        this.showError = true;
      },
    });
  }

  save(): void {
    if (this.newDiseaseFormGroup.invalid) {
      this.wasSubmitted = true;
    } else {
      this.showLoading = true;
      let symptoms = new Array<Symptom>();
      let symptomsNames = this.newDiseaseFormGroup.get('symptoms')?.value;

      if (symptomsNames && symptomsNames.length) {
        symptomsNames.forEach((s: string) => {
          symptoms.push({
            name: s,
          });
        });
      }

      let diseaseToBeSaved: Disease = {
        name: this.newDiseaseFormGroup.get('name')?.value,
        symptoms: symptoms,
      };
      this.diseaseService.create(diseaseToBeSaved).subscribe({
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
