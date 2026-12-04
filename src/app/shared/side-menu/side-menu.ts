import { Component, HostListener, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  number: string;
  label: string;
  route: string;
  exact?: boolean;
}

@Component({
  selector: 'app-side-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.css',
})
export class SideMenu implements OnDestroy {
  isMenuOpen = false;
  readonly currentYear = new Date().getFullYear();

  readonly navItems: NavItem[] = [
    { number: '01', label: 'HOME', route: '/', exact: true },
    { number: '02', label: 'ABOUT', route: '/about' },
    { number: '03', label: 'GALLERY', route: '/gallery' },
    { number: '04', label: 'LATEST', route: '/latest' },
    { number: '05', label: 'BEHIND THE LENS', route: '/behind-the-lens' },
  ];

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isMenuOpen) {
      this.closeMenu();
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    this.syncBodyScroll();
  }

  closeMenu(): void {
    if (!this.isMenuOpen) {
      return;
    }
    this.isMenuOpen = false;
    this.syncBodyScroll();
  }

  ngOnDestroy(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  private syncBodyScroll(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
    }
  }
}
