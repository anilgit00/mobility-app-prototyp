import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PointsSummary } from './points-summary';

describe('PointsSummary', () => {
  let component: PointsSummary;
  let fixture: ComponentFixture<PointsSummary>;

  const getCompiledElement = (): HTMLElement => {
    return fixture.nativeElement as HTMLElement;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PointsSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(PointsSummary);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the points title', () => {
    const compiled = getCompiledElement();

    expect(compiled.querySelector('[data-testid="points-title"]')).toBeTruthy();
  });

  it('should render the points value', () => {
    const compiled = getCompiledElement();

    expect(compiled.querySelector('[data-testid="points-value"]')).toBeTruthy();
  });

  it("should render today's earned points", () => {
    const compiled = getCompiledElement();

    expect(compiled.querySelector('[data-testid="today-points"]')).toBeTruthy();
  });

  it('should render the level information', () => {
    const compiled = getCompiledElement();

    expect(compiled.querySelector('[data-testid="level"]')).toBeTruthy();
  });

  it('should render the xp progress', () => {
    const compiled = getCompiledElement();

    expect(compiled.querySelector('[data-testid="xp-progress"]')).toBeTruthy();
  });

  it('should render the mascot placeholder', () => {
    const compiled = getCompiledElement();

    expect(compiled.querySelector('[data-testid="mascot"]')).toBeTruthy();
  });

  it('should render the reward button', () => {
    const compiled = getCompiledElement();

    expect(compiled.querySelector('[data-testid="reward-button"]')).toBeTruthy();
  });
});