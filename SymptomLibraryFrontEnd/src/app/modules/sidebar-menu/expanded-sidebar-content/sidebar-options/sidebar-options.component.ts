import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'sidebar-options',
  templateUrl: './sidebar-options.component.html',
  styleUrls: ['./sidebar-options.component.scss'],
})
export class SidebarOptionsComponent implements OnInit {
  constructor(private router: Router) {}
  options = new Array<{ name: string; redirect: string }>();

  ngOnInit(): void {
    this.options.push(
      {
        name: 'Symptoms',
        redirect: '/symptoms',
      },
      {
        name: 'Diseases',
        redirect: '/disease',
      },
      {
        name: 'Search',
        redirect: '/search',
      }
    );
  }

  public selectRedirect(
    optionSelected: { name: string; redirect: string },
    event: any
  ): void {
    this.router.navigate([optionSelected.redirect]);
    event.stopPropagation();
  }
}
