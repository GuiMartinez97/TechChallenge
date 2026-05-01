import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HeaderContainer {
  private title: string = '';
  private subTitle: string = '';

  public titleBehaviorSubject = new BehaviorSubject<{
    newTitle: string;
    newSubTitle: string;
  }>({ newTitle: this.title, newSubTitle: '' });

  public changeTitle(newTitle: string, subtTitle: string = '') {
    this.title = newTitle;
    this.subTitle = subtTitle;
    this.emitTitleChange();
  }

  private emitTitleChange(): void {
    this.titleBehaviorSubject.next({
      newTitle: this.title,
      newSubTitle: this.subTitle,
    });
  }
}
