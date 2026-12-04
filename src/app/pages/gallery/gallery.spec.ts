import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Gallery } from './gallery';

describe('Gallery', () => {
  let component: Gallery;
  let fixture: ComponentFixture<Gallery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Gallery],
    }).compileComponents();

    fixture = TestBed.createComponent(Gallery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create with all 19 gallery items', () => {
    expect(component).toBeTruthy();
    expect(component.items.length).toBe(19);
    expect(component.filteredItems.length).toBe(19);
  });

  it('should open, navigate, and close lightbox images accurately', () => {
    component.openImage(0);
    expect(component.selectedItem?.src).toBe('assets/images/black&white.jpg');

    component.nextImage();
    expect(component.selectedItem?.src).toBe('assets/images/blue.jpg');

    component.prevImage();
    expect(component.selectedItem?.src).toBe('assets/images/black&white.jpg');

    component.closeImage();
    expect(component.selectedItem).toBeNull();
  });

  it('should filter by category and reset active lightbox', () => {
    component.openImage(0);
    component.setCategory('Traditional');
    expect(component.selectedItem).toBeNull();
    expect(component.filteredItems.every((item) => item.category === 'Traditional')).toBe(true);
    expect(component.filteredItems.length).toBe(4);
  });
});
