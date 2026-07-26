import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatsOverview } from './stats-overview';

describe('StatsOverview', () => {
  let component: StatsOverview;
  let fixture: ComponentFixture<StatsOverview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatsOverview],
    }).compileComponents();

    fixture = TestBed.createComponent(StatsOverview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the streak card', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="streak-card"]')
    ).toBeTruthy();
  });

  it('should render the contribution card', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="contribution-card"]')
    ).toBeTruthy();
  });

  it('should render the streak value', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="streak-value"]')
    ).toBeTruthy();
  });

  it('should render the saved CO2 value', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="co2-value"]')
    ).toBeTruthy();
  });
});