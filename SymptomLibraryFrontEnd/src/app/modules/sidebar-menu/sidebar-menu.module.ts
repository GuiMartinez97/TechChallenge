import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { CompressedSidebarContentComponent } from './compressed-sidebar-content/compressed-sidebar-content.component';
import { ExpandedSidebarContentComponent } from './expanded-sidebar-content/expanded-sidebar-content.component';
import { SidebarOptionsComponent } from './expanded-sidebar-content/sidebar-options/sidebar-options.component';
import { SidebarMenuComponent } from './sidebar-menu.component';

@NgModule({
  declarations: [
    SidebarMenuComponent,
    ExpandedSidebarContentComponent,
    SidebarOptionsComponent,
    CompressedSidebarContentComponent,
  ],
  imports: [CommonModule],
  exports: [SidebarMenuComponent],
})
export class SidebarMenuModule {}
