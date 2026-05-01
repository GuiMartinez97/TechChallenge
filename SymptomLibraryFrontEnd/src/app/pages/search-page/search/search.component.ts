import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { HeaderContainer } from 'src/app/shared/containers/header-container';
import { Disease } from 'src/app/shared/models/disease.model';
import { DiseaseService } from 'src/app/shared/services/disease.service';
import { SymptomService } from 'src/app/shared/services/symptom.service';

@Component({
  selector: 'search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
})
export class SearchComponent implements OnInit {
  showError: boolean = false;
  errorLabel: string = '';
  headers = ['Disease Name'];
  contentsProp = ['name'];
  symptomsToBeListed = new Array<{ name: string; value: string }>();
  diseasesToBeListed = new Array<Disease>();
  searchFormGroup: FormGroup = new FormGroup({
    symptoms: new FormControl([]),
  });

  constructor(
    private symptomService: SymptomService,
    private diseaseService: DiseaseService,
    private headerContainer: HeaderContainer
  ) {}
  ngOnInit(): void {
    this.headerContainer.changeTitle('Search');
    this.symptomService.fildAll().subscribe({
      next: (resp) => {
        this.symptomsToBeListed = new Array<{ name: string; value: string }>();
        resp.forEach((r) => {
          this.symptomsToBeListed.push({ name: r.name, value: r.name });
        });
      },
      error: (err) => {
        this.errorLabel = 'Error during symptom fetch.';
        this.showError = true;
      },
    });
  }

  updateTable(): void {
    this.getDiseaseBySymptom();
  }

  private getDiseaseBySymptom(): void {
    let symptoms = this.searchFormGroup.get('symptoms')?.value;
    this.diseaseService.getDiseaseBySymptom(symptoms).subscribe({
      next: (resp) => {
        this.diseasesToBeListed = resp;
      },
      error: (err) => {
        this.errorLabel = 'Error during disease fetch.';
        this.showError = true;
      },
    });
  }
}
