import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopBanner } from './shop-banner';

describe('ShopBanner', () => {
  let component: ShopBanner;
  let fixture: ComponentFixture<ShopBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(ShopBanner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the banner', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="shop-banner"]')
    ).toBeTruthy();
  });

  it('should render the title', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="shop-title"]')
    ).toBeTruthy();
  });

  it('should render the description', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="shop-description"]')
    ).toBeTruthy();
  });

  it('should render the shop button', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="shop-button"]')
    ).toBeTruthy();
  });
});