import { BaseResourceModel } from './base-resource.model';

export class Symptom extends BaseResourceModel {
  name: string = '';
  static fromJson(jsonData: any): Symptom {
    return Object.assign(new Symptom(), jsonData);
  }
}
