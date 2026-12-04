import { Component, HostListener, OnDestroy } from '@angular/core';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

export type GalleryCategory = 'All' | 'Editorial' | 'Traditional' | 'Casual';

export interface GalleryItem {
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  colClass: string;
  fitMode?: 'cover' | 'contain';
  objectPosition?: string;
}

@Component({
  selector: 'app-gallery',
  imports: [RevealOnScrollDirective],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery implements OnDestroy {
  readonly categories: GalleryCategory[] = ['All', 'Editorial', 'Traditional', 'Casual'];
  activeCategory: GalleryCategory = 'All';
  selectedIndex: number | null = null;

  readonly items: GalleryItem[] = [
    {
      src: 'assets/images/black&white.jpg',
      alt: 'Maurrvi Singh - Monochrome Portrait',
      title: 'Monochrome Study',
      category: 'Editorial',
      colClass: 'col-lg-7 col-md-6',
    },
    {
      src: 'assets/images/blue.jpg',
      alt: 'Maurrvi Singh - Blue Casual Portrait',
      title: 'Natural Light',
      category: 'Casual',
      colClass: 'col-lg-5 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/New_Pink(1).jpg',
      alt: 'Maurrvi Singh - Pink Editorial Look I',
      title: 'Rose Silhouette I',
      category: 'Editorial',
      colClass: 'col-lg-4 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/New_Pink(2).jpg',
      alt: 'Maurrvi Singh - Pink Editorial Look II',
      title: 'Rose Silhouette II',
      category: 'Editorial',
      colClass: 'col-lg-4 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/New_Red(1).jpg',
      alt: 'Maurrvi Singh - Crimson Look I',
      title: 'Crimson Frame I',
      category: 'Editorial',
      colClass: 'col-lg-4 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/New_Red(2).jpg',
      alt: 'Maurrvi Singh - Crimson Look II',
      title: 'Crimson Frame II',
      category: 'Editorial',
      colClass: 'col-lg-6 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/New_Red(3).jpg',
      alt: 'Maurrvi Singh - Crimson Look III',
      title: 'Crimson Frame III',
      category: 'Editorial',
      colClass: 'col-lg-6 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/CordSet.jpg',
      alt: 'Maurrvi Singh - Co-ord Set Portrait I',
      title: 'Modern Poise I',
      category: 'Editorial',
      colClass: 'col-lg-4 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/CordSet(1).jpg',
      alt: 'Maurrvi Singh - Co-ord Set Portrait II',
      title: 'Modern Poise II',
      category: 'Editorial',
      colClass: 'col-lg-4 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/WhiteGown.jpg',
      alt: 'Maurrvi Singh - White Gown Portrait I',
      title: 'Ivory Grace I',
      category: 'Editorial',
      colClass: 'col-lg-4 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/WhiteGown(1).jpg',
      alt: 'Maurrvi Singh - White Gown Portrait II',
      title: 'Ivory Grace II',
      category: 'Editorial',
      colClass: 'col-lg-5 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/lahenga.jpg',
      alt: 'Maurrvi Singh - Traditional Lehenga',
      title: 'Heritage Drape',
      category: 'Traditional',
      colClass: 'col-lg-7 col-md-6',
    },
    {
      src: 'assets/images/Red-tshirt.jpg',
      alt: 'Maurrvi Singh - Red T-shirt Portrait',
      title: 'Candid Warmth',
      category: 'Casual',
      colClass: 'col-lg-5 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/blue (2).jpg',
      alt: 'Maurrvi Singh - Blue Portrait II',
      title: 'Quiet Focus',
      category: 'Casual',
      colClass: 'col-lg-7 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/red-tshirt (2).jpg',
      alt: 'Maurrvi Singh - Red T-shirt Candid',
      title: 'Afternoon Frame',
      category: 'Casual',
      colClass: 'col-lg-4 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/black (2).jpg',
      alt: 'Maurrvi Singh - Classic Black Look',
      title: 'Noir Mood',
      category: 'Editorial',
      colClass: 'col-lg-4 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/blackLahenga.jpg',
      alt: 'Maurrvi Singh - Black Lehenga',
      title: 'Midnight Heritage',
      category: 'Traditional',
      colClass: 'col-lg-4 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/YellowSaree.jpg',
      alt: 'Maurrvi Singh - Yellow Saree',
      title: 'Golden Drape',
      category: 'Traditional',
      colClass: 'col-lg-6 col-md-6',
      fitMode: 'contain',
    },
    {
      src: 'assets/images/Pink_saree.jpg',
      alt: 'Maurrvi Singh - Pink Saree',
      title: 'Blush Saree',
      category: 'Traditional',
      colClass: 'col-lg-6 col-md-6',
      fitMode: 'contain',
    },
  ];

  get filteredItems(): GalleryItem[] {
    if (this.activeCategory === 'All') {
      return this.items;
    }
    return this.items.filter((item) => item.category === this.activeCategory);
  }

  get selectedItem(): GalleryItem | null {
    if (this.selectedIndex === null) {
      return null;
    }
    return this.filteredItems[this.selectedIndex] ?? null;
  }

  setCategory(category: GalleryCategory): void {
    this.activeCategory = category;
    this.closeImage();
  }

  openImage(index: number): void {
    if (index < 0 || index >= this.filteredItems.length) {
      return;
    }
    this.selectedIndex = index;
    this.syncBodyScroll(true);
  }

  closeImage(): void {
    if (this.selectedIndex === null) {
      return;
    }
    this.selectedIndex = null;
    this.syncBodyScroll(false);
  }

  nextImage(event?: Event): void {
    event?.stopPropagation();
    if (this.selectedIndex === null || this.filteredItems.length === 0) {
      return;
    }
    this.selectedIndex = (this.selectedIndex + 1) % this.filteredItems.length;
  }

  prevImage(event?: Event): void {
    event?.stopPropagation();
    if (this.selectedIndex === null || this.filteredItems.length === 0) {
      return;
    }
    this.selectedIndex =
      (this.selectedIndex - 1 + this.filteredItems.length) % this.filteredItems.length;
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (this.selectedIndex === null) {
      return;
    }
    if (event.key === 'Escape') {
      this.closeImage();
    } else if (event.key === 'ArrowRight') {
      this.nextImage();
    } else if (event.key === 'ArrowLeft') {
      this.prevImage();
    }
  }

  ngOnDestroy(): void {
    this.syncBodyScroll(false);
  }

  formatIndex(index: number): string {
    return (index + 1).toString().padStart(2, '0');
  }

  private syncBodyScroll(locked: boolean): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = locked ? 'hidden' : '';
    }
  }
}
