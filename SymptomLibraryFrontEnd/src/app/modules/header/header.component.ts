import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { HeaderContainer } from 'src/app/shared/containers/header-container';

@Component({
  selector: 'header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit, OnDestroy {
  public title: string = '';
  public subTitle: string = '';
  public userName: string = '';
  private subscription = new Subscription();

  constructor(private headerContainer: HeaderContainer) {}

  public ngOnInit(): void {
    this.subscription.add(
      this.headerContainer.titleBehaviorSubject.subscribe((titleObj) => {
        this.title = titleObj.newTitle;
        this.subTitle = titleObj.newSubTitle;
      })
    );
  }

  public ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
