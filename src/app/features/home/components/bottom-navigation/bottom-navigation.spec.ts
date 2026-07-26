import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottomNavigation } from './bottom-navigation';

describe('BottomNavigation', () => {
  let component: BottomNavigation;
  let fixture: ComponentFixture<BottomNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BottomNavigation],
    }).compileComponents();

    fixture = TestBed.createComponent(BottomNavigation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the navigation', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="bottom-navigation"]')
    ).toBeTruthy();
  });

  it('should render four navigation items', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelectorAll('[data-testid="navigation-item"]').length
    ).toBe(4);
  });

  it('should mark the home item as active', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="navigation-item"].is-active')
    ).toBeTruthy();
  });
});