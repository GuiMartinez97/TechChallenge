import { Injectable, Injector } from '@angular/core';
import { catchError, map } from 'rxjs';
import { Disease } from '../models/disease.model';
import { BaseResourceService } from './base-resource.service';

@Injectable({
  providedIn: 'root',
})
export class DiseaseService extends BaseResourceService<Disease> {
  constructor(protected override injector: Injector) {
    super('disease', injector, Disease.fromJson);
  }

  public getDiseaseBySymptom(symptoms: any) {
    return this.http
      .get(this.getUrlApi(this.apiPath + '/findAll/symptoms'), {
        params: { symptoms },
      })
      .pipe(
        map((resp: any) => this.jsonDataToResources(resp)),
        catchError(this.handleError)
      );
  }
}
