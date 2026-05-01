import { Injectable, Injector } from '@angular/core';
import { Symptom } from '../models/symptom.model';
import { BaseResourceService } from './base-resource.service';

@Injectable({
  providedIn: 'root',
})
export class SymptomService extends BaseResourceService<Symptom> {
  constructor(protected override injector: Injector) {
    super('symptom', injector, Symptom.fromJson);
  }
}
