import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { SidebarContainer } from 'src/app/shared/containers/sidebar-container';

@Component({
  selector: 'sidebar-menu',
  templateUrl: './sidebar-menu.component.html',
  styleUrls: ['./sidebar-menu.component.scss'],
})
export class SidebarMenuComponent implements OnInit, OnDestroy {
  public isSidebarExpanded: boolean = false;
  private subscription = new Subscription();

  constructor(private sidebarContainer: SidebarContainer) {}

  public ngOnInit(): void {
    this.subscription.add(
      this.sidebarContainer.isSidebarExpandedBehaviorSubject.subscribe(
        async (isSidebarExpanded) => {
          if (!isSidebarExpanded) {
            await this.delay(350);
          }

          this.isSidebarExpanded = isSidebarExpanded;
        }
      )
    );
  }

  public ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  public sidebarClicked(): void {
    this.sidebarContainer.toggleSideBar();
  }

  private delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
