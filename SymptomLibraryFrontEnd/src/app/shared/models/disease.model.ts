import { BaseResourceModel } from './base-resource.model';
import { Symptom } from './symptom.model';

export class Disease extends BaseResourceModel {
  name: string = '';
  symptoms = new Array<Symptom>();
  static fromJson(jsonData: any): Disease {
    return Object.assign(new Disease(), jsonData);
  }
}
