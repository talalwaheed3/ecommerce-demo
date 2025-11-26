import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss'],
})
export class AdminComponent implements OnInit {
  sidebarOpen = true;
  isMobile = false;

  ngOnInit() {
    this.onResize();
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  @HostListener('window:resize')
  onResize() {
    // this.isMobile = window.innerWidth < 768;
    this.sidebarOpen = !this.isMobile; // default: open on desktop, closed on mobile
  }
}
