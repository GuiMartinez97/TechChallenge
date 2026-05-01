import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SearchPageRoutingModule } from './search-page-routing.module';
import { SearchModule } from './search/search.module';

@NgModule({
  declarations: [],
  imports: [CommonModule, SearchPageRoutingModule, SearchModule],
})
export class SearchPageModule {}
