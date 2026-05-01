import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'search', pathMatch: 'full' },
  {
    path: 'search',
    loadChildren: () =>
      import('./pages/search-page/search-page.module').then(
        (m) => m.SearchPageModule
      ),
  },
  {
    path: 'disease',
    loadChildren: () =>
      import('./pages/disease-page/disease-page.module').then(
        (m) => m.DiseasePageModule
      ),
  },
  {
    path: 'symptoms',
    loadChildren: () =>
      import('./pages/symptoms-page/symptoms-page.module').then(
        (m) => m.SymptomsPageModule
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
