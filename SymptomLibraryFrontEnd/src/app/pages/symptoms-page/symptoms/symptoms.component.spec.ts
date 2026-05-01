import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { SymptomLibraryInputModule } from 'src/app/shared/components/symptom-library-input/symptom-library-input.module';
import { SymptomsComponent } from './symptoms.component';

describe('DiseaseComponent', () => {
  let component: SymptomsComponent;
  let fixture: ComponentFixture<SymptomsComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [SymptomsComponent],
      imports: [HttpClientTestingModule, RouterTestingModule, SymptomLibraryInputModule],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(SymptomsComponent);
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
