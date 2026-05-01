import { Component } from '@angular/core';
import { SidebarContainer } from './shared/containers/sidebar-container';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  constructor(private sidebarContainer: SidebarContainer) {}
  title = 'SymptomLibraryFrontEnd';
  public compressSidebar(): void {
    this.sidebarContainer.compress();
  }
}
