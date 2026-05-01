import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SidebarContainer {
  private isSidebarExpanded: boolean = false;
  public isSidebarExpandedBehaviorSubject = new BehaviorSubject<boolean>(false);

  public toggleSideBar(): void {
    const nextSidebarState: boolean = this.isSidebarExpanded ? false : true;
    const sidebarClasses: DOMTokenList =
      document.getElementsByClassName('sidebar')[0].classList;
    nextSidebarState
      ? sidebarClasses.add('expanded-sidebar')
      : sidebarClasses.remove('expanded-sidebar');
    this.isSidebarExpanded = nextSidebarState;
    this.isSidebarExpandedBehaviorSubject.next(nextSidebarState);
    document.body.classList.add('push');
  }

  public compress(): void {
    if (this.isSidebarExpanded) {
      this.toggleSideBar();
    }
  }
}
