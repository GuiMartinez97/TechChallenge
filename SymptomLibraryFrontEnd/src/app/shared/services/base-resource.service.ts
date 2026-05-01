import { HttpClient } from '@angular/common/http';
import { Injector } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BaseResourceModel } from '../models/base-resource.model';

export abstract class BaseResourceService<T extends BaseResourceModel> {
  protected http: HttpClient;
  protected router: Router;

  constructor(
    protected apiPath: string,
    protected injector: Injector,
    protected jsonDataToResourceFn: (jsonData: any) => T
  ) {
    this.http = injector.get(HttpClient);
    this.router = injector.get(Router);
  }

  fildAll(): Observable<T[]> {
    return this.http.get(this.getUrlApi(this.apiPath + '/findAll')).pipe(
      map((resp) => this.jsonDataToResources(resp)),
      catchError(this.handleError)
    );
  }

  create(resource: T): Observable<T> {
    return this.http
      .post(this.getUrlApi(this.apiPath + '/create'), resource)
      .pipe(
        map((resp) => this.jsonDataToResource(resp)),
        catchError(this.handleError)
      );
  }

  protected jsonDataToResources(jsonData: any): T[] {
    const resources: T[] = [];

    if (jsonData && jsonData.length > 0) {
      jsonData.forEach((element: any) =>
        resources.push(this.jsonDataToResourceFn(element))
      );
    }

    return resources;
  }

  protected jsonDataToResource(jsonData: any): T {
    return this.jsonDataToResourceFn(jsonData);
  }

  protected handleError(error: any): Observable<any> {
    console.log('request error => ', error);
    return throwError(() => error);
  }

  protected getUrlApi(suffix: String) {
    return `${environment.API}${suffix}`;
  }
}
