import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuessHeader } from './guess-header';

describe('GuessHeader', () => {
  let component: GuessHeader;
  let fixture: ComponentFixture<GuessHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuessHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(GuessHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
