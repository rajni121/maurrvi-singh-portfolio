import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { BehindTheLens } from './behind-the-lens';

describe('BehindTheLens', () => {
  let component: BehindTheLens;
  let fixture: ComponentFixture<BehindTheLens>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BehindTheLens],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BehindTheLens);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
