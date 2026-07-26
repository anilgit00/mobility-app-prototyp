import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChallengeList } from './challenge-list';

describe('ChallengeList', () => {
  let component: ChallengeList;
  let fixture: ComponentFixture<ChallengeList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChallengeList],
    }).compileComponents();

    fixture = TestBed.createComponent(ChallengeList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the section title', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="challenge-title"]')
    ).toBeTruthy();
  });

  it('should render the "show all" button', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('[data-testid="show-all"]')
    ).toBeTruthy();
  });

  it('should render three challenge cards', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelectorAll('[data-testid="challenge-card"]').length
    ).toBe(3);
  });
});