import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { SidebarContainer } from 'src/app/shared/containers/sidebar-container';

@Component({
  selector: 'expanded-sidebar-content',
  templateUrl: './expanded-sidebar-content.component.html',
  styleUrls: ['./expanded-sidebar-content.component.scss'],
})
export class ExpandedSidebarContentComponent implements OnInit, OnDestroy {
  private subscription = new Subscription();
  showSidebar: boolean = true;

  constructor(private sidebarContainer: SidebarContainer) {}

  public ngOnInit(): void {
    this.subscription.add(
      this.sidebarContainer.isSidebarExpandedBehaviorSubject.subscribe(
        async (isSidebarExpanded) => {
          if (!isSidebarExpanded) {
            this.showSidebar = false;
          }
        }
      )
    );
  }

  public ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
