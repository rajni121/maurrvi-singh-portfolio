import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Latest } from './latest';

describe('Latest', () => {
  let component: Latest;
  let fixture: ComponentFixture<Latest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Latest],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Latest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
