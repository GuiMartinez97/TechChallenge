import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { DiseaseComponent } from './disease.component';
import { RouterTestingModule } from '@angular/router/testing';
import { SymptomLibrarySelectionListModule } from 'src/app/shared/components/symptom-library-selection-list/symptom-library-selection-list.module';
import { SymptomLibraryInputModule } from 'src/app/shared/components/symptom-library-input/symptom-library-input.module';

describe('DiseaseComponent', () => {
  let component: DiseaseComponent;
  let fixture: ComponentFixture<DiseaseComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [DiseaseComponent],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        SymptomLibrarySelectionListModule,
        SymptomLibraryInputModule,
      ],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(DiseaseComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('required field', () => {
    component.save();
    expect(component.wasSubmitted).toBe(true);
  });
});
